"""
爬虫配置文件

所有平台搜索关键词、请求头、输出路径等集中管理。
"""

# ── 搜索关键词 ──────────────────────────────────────────────
SEARCH_KEYWORDS = [
    "求职被骗",
    "招聘骗局",
    "培训贷",
    "劳动合同陷阱",
    "试用期不交社保",
    "劳动仲裁经验",
    "面试避坑",
    "offer 骗局",
    "外包避坑",
    "竞业协议",
    "被裁员怎么办",
    "变相降薪",
    "无偿加班",
    "付费内推",
    "黑中介",
]

# ── 采集平台配置 ──────────────────────────────────────────
PLATFORMS = {
    "zhihu": {
        "name": "知乎",
        "enabled": True,
        "search_url": "https://www.zhihu.com/search?type=content&q={keyword}",
        "rate_limit": 2.0,  # 请求间隔（秒）
    },
    "xiaohongshu": {
        "name": "小红书",
        "enabled": False,  # 反爬严格，需手动采集
        "note": "小红书反爬机制严格，建议使用手动采集或第三方工具",
    },
    "maimai": {
        "name": "脉脉",
        "enabled": False,
        "note": "脉脉需要登录才能查看完整内容",
    },
    "bilibili": {
        "name": "B 站",
        "enabled": True,
        "search_url": "https://search.bilibili.com/all?keyword={keyword}",
        "rate_limit": 1.5,
    },
    "douban": {
        "name": "豆瓣",
        "enabled": True,
        "search_url": "https://www.douban.com/search?q={keyword}",
        "rate_limit": 3.0,
    },
}

# ── 请求配置 ──────────────────────────────────────────────
REQUEST_HEADERS = {
    "User-Agent": (
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) "
        "AppleWebKit/537.36 (KHTML, like Gecko) "
        "Chrome/125.0.0.0 Safari/537.36"
    ),
    "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "Accept-Language": "zh-CN,zh;q=0.9,en;q=0.8",
}

REQUEST_TIMEOUT = 30  # 秒

# ── 输出配置 ──────────────────────────────────────────────
OUTPUT_DIR = "../data/"  # 相对 crawler 目录

# ── 代理配置（可选） ──────────────────────────────────────
PROXY = None
# PROXY = {"http": "http://127.0.0.1:7890", "https": "http://127.0.0.1:7890"}
