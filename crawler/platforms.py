"""
各平台采集器实现

使用 requests + BeautifulSoup 进行基础采集。
注意：部分平台反爬严格，可能需要进行额外的反反爬处理。
"""

import os
import json
import time
import logging
import requests
from bs4 import BeautifulSoup
from urllib.parse import quote

from config import (
    SEARCH_KEYWORDS,
    PLATFORMS,
    REQUEST_HEADERS,
    REQUEST_TIMEOUT,
    OUTPUT_DIR,
    PROXY,
)

logger = logging.getLogger(__name__)


class BaseCollector:
    """采集器基类"""

    def __init__(self, platform_key):
        self.platform_key = platform_key
        self.config = PLATFORMS.get(platform_key, {})
        self.session = requests.Session()
        self.session.headers.update(REQUEST_HEADERS)
        if PROXY:
            self.session.proxies.update(PROXY)
        self.results = []

    def search(self, keyword):
        """搜索关键词（子类实现）"""
        raise NotImplementedError

    def run(self, keywords=None):
        """批量搜索所有关键词"""
        kw_list = keywords or SEARCH_KEYWORDS
        for kw in kw_list:
            logger.info(f"[{self.config['name']}] 搜索: {kw}")
            try:
                self.search(kw)
                # 限速
                time.sleep(self.config.get("rate_limit", 2.0))
            except Exception as e:
                logger.error(f"[{self.config['name']}] 搜索失败 '{kw}': {e}")
        return self.results

    def save(self, filename=None):
        """保存结果到 JSON"""
        if not filename:
            filename = f"{self.platform_key}_results.json"
        out_path = os.path.join(OUTPUT_DIR, filename)
        os.makedirs(os.path.dirname(out_path), exist_ok=True)
        with open(out_path, "w", encoding="utf-8") as f:
            json.dump(self.results, f, ensure_ascii=False, indent=2)
        logger.info(f"已保存 {len(self.results)} 条结果到 {out_path}")
        return out_path


class ZhihuCollector(BaseCollector):
    """知乎采集器"""

    def __init__(self):
        super().__init__("zhihu")

    def search(self, keyword):
        url = self.config["search_url"].format(keyword=quote(keyword))
        resp = self.session.get(url, timeout=REQUEST_TIMEOUT)
        resp.encoding = "utf-8"
        soup = BeautifulSoup(resp.text, "html.parser")

        # 知乎搜索结果在 data-state 属性中
        # 这里做基础解析，完整解析需要处理其 SPA 数据
        for item in soup.select(".ContentItem"):
            title_el = item.select_one(".ContentItem-title")
            excerpt_el = item.select_one(".RichText")
            if title_el:
                self.results.append({
                    "platform": "zhihu",
                    "keyword": keyword,
                    "title": title_el.get_text(strip=True),
                    "excerpt": excerpt_el.get_text(strip=True)[:300] if excerpt_el else "",
                    "url": "",  # 需要从链接中提取
                })


class BilibiliCollector(BaseCollector):
    """B 站采集器"""

    def __init__(self):
        super().__init__("bilibili")

    def search(self, keyword):
        url = self.config["search_url"].format(keyword=quote(keyword))
        resp = self.session.get(url, timeout=REQUEST_TIMEOUT)
        resp.encoding = "utf-8"
        soup = BeautifulSoup(resp.text, "html.parser")

        for item in soup.select(".video-item"):
            title_el = item.select_one(".title")
            desc_el = item.select_one(".des")
            link_el = item.select_one("a")
            if title_el:
                self.results.append({
                    "platform": "bilibili",
                    "keyword": keyword,
                    "title": title_el.get_text(strip=True),
                    "excerpt": desc_el.get_text(strip=True)[:300] if desc_el else "",
                    "url": "https:" + link_el.get("href", "") if link_el else "",
                })


class DoubanCollector(BaseCollector):
    """豆瓣采集器"""

    def __init__(self):
        super().__init__("douban")

    def search(self, keyword):
        url = self.config["search_url"].format(keyword=quote(keyword))
        resp = self.session.get(url, timeout=REQUEST_TIMEOUT)
        resp.encoding = "utf-8"
        soup = BeautifulSoup(resp.text, "html.parser")

        for item in soup.select(".result"):
            title_el = item.select_one(".title a")
            content_el = item.select_one(".content")
            if title_el:
                self.results.append({
                    "platform": "douban",
                    "keyword": keyword,
                    "title": title_el.get_text(strip=True),
                    "excerpt": content_el.get_text(strip=True)[:300] if content_el else "",
                    "url": title_el.get("href", ""),
                })


def run_all():
    """运行所有启用的采集器"""
    all_results = {}
    collectors = {
        "zhihu": ZhihuCollector,
        "bilibili": BilibiliCollector,
        "douban": DoubanCollector,
    }

    for key, collector_cls in collectors.items():
        cfg = PLATFORMS.get(key, {})
        if not cfg.get("enabled", False):
            logger.info(f"跳过 {cfg.get('name', key)}（未启用）")
            continue

        logger.info(f"\n{'=' * 50}")
        logger.info(f"开始采集 {cfg['name']}...")
        collector = collector_cls()
        results = collector.run()
        filepath = collector.save()
        all_results[key] = {"count": len(results), "file": filepath}
        logger.info(f"{cfg['name']} 采集完成: {len(results)} 条")

    return all_results


if __name__ == "__main__":
    logging.basicConfig(
        level=logging.INFO,
        format="%(asctime)s [%(levelname)s] %(message)s",
    )
    run_all()
