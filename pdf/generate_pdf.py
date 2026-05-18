#!/usr/bin/env python3
"""
极简严明・求职就业避坑终极指南 - PDF 生成脚本（ReportLab 版）
将 Markdown 源文件转换为格式化 PDF 文档
"""

import re
import os
import sys

# ── 配置 ──────────────────────────────────────────────────────
CONTENT_FILE = os.path.join(os.path.dirname(__file__), "..", "content", "完整指南.md")
OUTPUT_FILE = os.path.join(os.path.dirname(__file__), "..", "极简严明-求职避坑指南.pdf")

# ── reportlab 导入 ──────────────────────────────────────────
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm, cm
from reportlab.lib.colors import HexColor, black, white, Color
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Spacer, PageBreak,
    Table, TableStyle, ListFlowable, ListItem,
    KeepTogether, Flowable,
)
from reportlab.lib.enums import TA_LEFT, TA_CENTER, TA_JUSTIFY
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

# ── 字体注册 ────────────────────────────────────────────────
def find_cjk_font():
    """注册中文字体，返回 (regular_font_name, bold_font_name)"""
    candidates = [
        # Windows
        ("C:/Windows/Fonts/simsun.ttc", "SimSun"),
        ("C:/Windows/Fonts/msyh.ttc", "Microsoft YaHei"),
        ("C:/Windows/Fonts/simhei.ttf", "SimHei"),
        ("C:/Windows/Fonts/msyhbd.ttc", "Microsoft YaHei Bold"),
        # macOS
        ("/System/Library/Fonts/PingFang.ttc", "PingFang SC"),
        ("/System/Library/Fonts/STHeiti Light.ttc", "STHeiti"),
        ("/Library/Fonts/Arial Unicode.ttf", "Arial Unicode MS"),
        # Linux
        ("/usr/share/fonts/truetype/noto/NotoSansCJK-Regular.ttc", "Noto Sans CJK SC"),
        ("/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc", "Noto Sans CJK SC"),
    ]

    for font_path, font_name in candidates:
        if os.path.exists(font_path):
            try:
                pdfmetrics.registerFont(TTFont("CJK", font_path))
                pdfmetrics.registerFont(TTFont("CJK-Bold", font_path))
                print(f"  字体加载成功: {font_name} ({font_path})")
                return "CJK", "CJK-Bold"
            except Exception as e:
                print(f"  字体 '{font_name}' 加载失败: {e}")

    # If all else fails, try any .ttf file in Windows Fonts
    win_fonts_dir = "C:/Windows/Fonts"
    if os.path.exists(win_fonts_dir):
        for f in os.listdir(win_fonts_dir):
            if f.endswith(".ttf") and not f.startswith("wgl"):
                fp = os.path.join(win_fonts_dir, f)
                try:
                    pdfmetrics.registerFont(TTFont("CJK", fp))
                    pdfmetrics.registerFont(TTFont("CJK-Bold", fp))
                    print(f"  手动字体加载成功: {fp}")
                    return "CJK", "CJK-Bold"
                except Exception:
                    continue

    print("⚠ 未找到系统中文字体！PDF 中文将无法正常显示。")
    # Register a default font anyway
    from reportlab.pdfbase.pdfmetrics import _fonts
    return "Helvetica", "Helvetica-Bold"


FONT_REGULAR, FONT_BOLD = find_cjk_font()


# ── 颜色方案 ────────────────────────────────────────────────
COLOR_PRIMARY = HexColor("#C81E1E")     # 主红
COLOR_PRIMARY_DARK = HexColor("#8B0000")
COLOR_HEADING = HexColor("#222222")
COLOR_BODY = HexColor("#333333")
COLOR_MUTED = HexColor("#888888")
COLOR_LIGHT_BG = HexColor("#F5F5F5")
COLOR_WARNING_BG = HexColor("#FFF0F0")
COLOR_TIP_BG = HexColor("#EBF5FF")
COLOR_TABLE_HEADER = HexColor("#C81E1E")
COLOR_TABLE_ALT = HexColor("#F8F8F8")


# ── 样式 ────────────────────────────────────────────────────
def make_styles():
    """创建全局段落样式"""
    styles = {}

    styles["cover_title"] = ParagraphStyle(
        "CoverTitle", fontName=FONT_BOLD, fontSize=28,
        leading=36, alignment=TA_CENTER, textColor=COLOR_HEADING,
        spaceAfter=6*mm,
    )
    styles["cover_subtitle"] = ParagraphStyle(
        "CoverSubtitle", fontName=FONT_REGULAR, fontSize=16,
        leading=22, alignment=TA_CENTER, textColor=HexColor("#555555"),
        spaceAfter=8*mm,
    )
    styles["cover_desc"] = ParagraphStyle(
        "CoverDesc", fontName=FONT_REGULAR, fontSize=11,
        leading=16, alignment=TA_CENTER, textColor=HexColor("#777777"),
        spaceAfter=4*mm,
    )
    styles["cover_tagline"] = ParagraphStyle(
        "CoverTagline", fontName=FONT_REGULAR, fontSize=10,
        leading=14, alignment=TA_CENTER, textColor=HexColor("#999999"),
    )

    styles["h1"] = ParagraphStyle(
        "H1", fontName=FONT_BOLD, fontSize=18, leading=24,
        textColor=COLOR_HEADING, spaceBefore=4*mm, spaceAfter=6*mm,
    )
    styles["h2"] = ParagraphStyle(
        "H2", fontName=FONT_BOLD, fontSize=14, leading=20,
        textColor=HexColor("#333333"), spaceBefore=5*mm, spaceAfter=3*mm,
    )
    styles["h3"] = ParagraphStyle(
        "H3", fontName=FONT_BOLD, fontSize=12, leading=17,
        textColor=HexColor("#444444"), spaceBefore=3*mm, spaceAfter=2*mm,
    )
    styles["h4"] = ParagraphStyle(
        "H4", fontName=FONT_BOLD, fontSize=11, leading=15,
        textColor=HexColor("#555555"), spaceBefore=2*mm, spaceAfter=2*mm,
    )

    styles["body"] = ParagraphStyle(
        "Body", fontName=FONT_REGULAR, fontSize=10, leading=16,
        textColor=COLOR_BODY, spaceBefore=1*mm, spaceAfter=1*mm,
        alignment=TA_JUSTIFY,
    )
    styles["body_small"] = ParagraphStyle(
        "BodySmall", fontName=FONT_REGULAR, fontSize=9, leading=13,
        textColor=HexColor("#666666"), spaceBefore=0.5*mm, spaceAfter=0.5*mm,
    )
    styles["bullet"] = ParagraphStyle(
        "Bullet", fontName=FONT_REGULAR, fontSize=10, leading=16,
        textColor=COLOR_BODY, spaceBefore=0.5*mm, spaceAfter=0.5*mm,
        leftIndent=8*mm, bulletIndent=3*mm,
    )
    styles["bullet_bold"] = ParagraphStyle(
        "BulletBold", fontName=FONT_BOLD, fontSize=10, leading=16,
        textColor=COLOR_BODY, spaceBefore=0.5*mm, spaceAfter=0.5*mm,
        leftIndent=8*mm, bulletIndent=3*mm,
    )
    styles["checkbox"] = ParagraphStyle(
        "Checkbox", fontName=FONT_REGULAR, fontSize=10, leading=16,
        textColor=COLOR_BODY, spaceBefore=0.3*mm, spaceAfter=0.3*mm,
        leftIndent=12*mm, bulletIndent=5*mm,
    )
    styles["toc"] = ParagraphStyle(
        "TOC", fontName=FONT_BOLD, fontSize=12, leading=20,
        textColor=COLOR_HEADING, spaceBefore=2*mm, spaceAfter=2*mm,
        leftIndent=10*mm,
    )
    styles["blockquote"] = ParagraphStyle(
        "Blockquote", fontName=FONT_REGULAR, fontSize=9, leading=14,
        textColor=HexColor("#555555"), spaceBefore=2*mm, spaceAfter=2*mm,
        leftIndent=8*mm, rightIndent=8*mm,
    )
    styles["warning"] = ParagraphStyle(
        "Warning", fontName=FONT_BOLD, fontSize=10, leading=15,
        textColor=HexColor("#B00000"), spaceBefore=2*mm, spaceAfter=2*mm,
        leftIndent=4*mm, rightIndent=4*mm,
    )
    styles["tip"] = ParagraphStyle(
        "Tip", fontName=FONT_REGULAR, fontSize=10, leading=15,
        textColor=HexColor("#2A4C7A"), spaceBefore=2*mm, spaceAfter=2*mm,
        leftIndent=4*mm, rightIndent=4*mm,
    )
    return styles


S = make_styles()


# ── 自定义 Flowables ────────────────────────────────────────
class WarningBox(Flowable):
    """红色警示框"""
    def __init__(self, text, style=S["warning"]):
        Flowable.__init__(self)
        self.text = text
        self.style = style
        self.padding = 6*mm

    def wrap(self, availWidth, availHeight):
        p = Paragraph(f'<font color="#B00000">⚠ </font>{self.text}', self.style)
        p_w, p_h = p.wrap(availWidth - 2*self.padding, availHeight)
        self._content = p
        self._content_w = availWidth - 2*self.padding
        self.width = availWidth
        self.height = p_h + 2*self.padding
        return self.width, self.height

    def draw(self):
        self.canv.setFillColor(COLOR_WARNING_BG)
        self.canv.setStrokeColor(HexColor("#C81E1E"))
        self.canv.setLineWidth(0.5)
        self.canv.roundRect(0, 0, self.width, self.height, 3, fill=1, stroke=1)
        self._content.drawOn(self.canv, self.padding, self.padding)


class TipBox(Flowable):
    """蓝色提示框"""
    def __init__(self, text, style=S["tip"]):
        Flowable.__init__(self)
        self.text = text
        self.style = style
        self.padding = 6*mm

    def wrap(self, availWidth, availHeight):
        p = Paragraph(f'<font color="#3264A0">► </font>{self.text}', self.style)
        p_w, p_h = p.wrap(availWidth - 2*self.padding, availHeight)
        self._content = p
        self._content_w = availWidth - 2*self.padding
        self.width = availWidth
        self.height = p_h + 2*self.padding
        return self.width, self.height

    def draw(self):
        self.canv.setFillColor(COLOR_TIP_BG)
        self.canv.setStrokeColor(HexColor("#3264A0"))
        self.canv.setLineWidth(0.5)
        self.canv.roundRect(0, 0, self.width, self.height, 3, fill=1, stroke=1)
        self._content.drawOn(self.canv, self.padding, self.padding)


class SectionDivider(Flowable):
    """章节分隔线"""
    def __init__(self):
        Flowable.__init__(self)
        self.width = 80*mm
        self.height = 4*mm

    def wrap(self, availWidth, availHeight):
        return self.width, self.height

    def draw(self):
        self.canv.setStrokeColor(HexColor("#D0D0D0"))
        self.canv.setLineWidth(0.3)
        mid = self.width / 2
        self.canv.line(0, self.height/2, self.width, self.height/2)


class HRule(Flowable):
    """水平分隔线"""
    def wrap(self, availWidth, availHeight):
        return availWidth, 4*mm
    def draw(self):
        self.canv.setStrokeColor(HexColor("#CCCCCC"))
        self.canv.setLineWidth(0.5)
        self.canv.line(0, 2*mm, self.width, 2*mm)


# ── 页眉页脚 ────────────────────────────────────────────────
def add_header_footer(canvas, doc):
    """每页渲染页眉页脚"""
    canvas.saveState()
    page_num = doc.page

    if page_num == 1:
        canvas.restoreState()
        return

    # Header line
    canvas.setStrokeColor(HexColor("#DDDDDD"))
    canvas.setLineWidth(0.3)
    canvas.line(20*mm, A4[1] - 16*mm, A4[0] - 20*mm, A4[1] - 16*mm)

    # Header text
    canvas.setFont(FONT_REGULAR, 7)
    canvas.setFillColor(HexColor("#999999"))
    canvas.drawString(20*mm, A4[1] - 14*mm, "极简严明・全网求职就业避坑终极指南")

    # Footer
    canvas.setFont(FONT_REGULAR, 8)
    canvas.setFillColor(HexColor("#BBBBBB"))
    canvas.drawCentredString(A4[0] / 2, 12*mm, f"— {page_num} —")

    canvas.restoreState()


# ── Markdown 解析 & 转 Flowables ───────────────────────────
def parse_markdown(filepath):
    """将 Markdown 文件解析为流式内容列表"""
    with open(filepath, "r", encoding="utf-8") as f:
        lines = f.readlines()

    story = []
    in_table = False
    table_data = []
    in_code_block = False
    in_blockquote = False
    blockquote_lines = []

    def flush_blockquote():
        nonlocal blockquote_lines, in_blockquote
        if blockquote_lines:
            text = "<br/>".join(blockquote_lines)
            p = Paragraph(text, S["blockquote"])
            # Wrap in a light background box
            from reportlab.platypus import Frame
            story.append(Paragraph(text, S["blockquote"]))
            blockquote_lines = []
            in_blockquote = False

    i = 0
    while i < len(lines):
        raw = lines[i]
        line = raw.rstrip()
        stripped = line.strip()

        # Skip frontmatter
        if stripped == "---" and i < 3:
            i += 1
            while i < len(lines) and lines[i].strip() != "---":
                i += 1
                if i >= len(lines):
                    break
            i += 1
            continue

        # Code block
        if stripped.startswith("```"):
            if in_code_block:
                in_code_block = False
            else:
                in_code_block = True
            i += 1
            continue
        if in_code_block:
            i += 1
            continue

        # Close blockquote on blank line
        if not stripped and in_blockquote:
            flush_blockquote()
            i += 1
            continue

        # Blockquote
        if stripped.startswith(">") and not stripped.startswith("> "):
            pass  # check for >**
        if stripped.startswith("> ") or stripped.startswith(">> "):
            content = stripped.lstrip(">").strip()
            in_blockquote = True
            blockquote_lines.append(content)
            i += 1
            continue

        if stripped.startswith(">"):
            content = stripped[1:].strip()
            in_blockquote = True
            blockquote_lines.append(content)
            i += 1
            continue

        # Empty line
        if not stripped:
            flush_blockquote()
            if in_table and table_data:
                story.extend(render_table(table_data))
                table_data = []
                in_table = False
            i += 1
            continue

        # ── Headings ──
        if stripped.startswith("# ") and "目录" not in stripped and "求职" not in stripped[:12] and len(stripped) > 4:
            flush_blockquote()
            story.append(PageBreak())
            text = stripped[2:]
            story.append(Paragraph(text, S["h1"]))
            i += 1
            continue

        if stripped.startswith("## "):
            flush_blockquote()
            text = stripped[3:]
            story.append(Paragraph(text, S["h2"]))
            i += 1
            continue

        if stripped.startswith("### "):
            flush_blockquote()
            text = stripped[4:]
            story.append(Paragraph(text, S["h3"]))
            i += 1
            continue

        if stripped.startswith("#### "):
            flush_blockquote()
            text = stripped[5:]
            story.append(Paragraph(text, S["h4"]))
            i += 1
            continue

        # ── Table ──
        if "|" in stripped and stripped.startswith("|"):
            cols = [c.strip() for c in stripped.split("|")[1:-1]]
            # Check if separator row
            if all(set(c) <= set("-: ") for c in cols):
                i += 1
                continue
            in_table = True
            table_data.append(cols)
            i += 1
            continue

        if in_table and table_data:
            story.extend(render_table(table_data))
            table_data = []
            in_table = False

        # ── TOC entries ──
        if re.match(r'^\s*- \[.+\]\(#', stripped):
            text = re.sub(r'\[(.+?)\]\(.+?\)', r'\1', stripped).lstrip("- ").strip()
            story.append(Paragraph(text, S["toc"]))
            i += 1
            continue

        # ── Checklists ──
        if stripped.startswith("- [ ]"):
            text = stripped[5:].strip()
            p = Paragraph(f'☐  {text}', S["checkbox"])
            story.append(p)
            i += 1
            continue
        if stripped.startswith("- [x]") or stripped.startswith("- [X]"):
            text = stripped[5:].strip()
            p = Paragraph(f'☑  {text}', S["checkbox"])
            story.append(p)
            i += 1
            continue

        # ── Numbered sections like "1.1 ..." or "红线 1：" ──
        if re.match(r'^[\d]+\.[\d]+\s', stripped):
            story.append(Paragraph(stripped, S["h4"]))
            i += 1
            continue

        # ── Bullet items ──
        if stripped.startswith("- ") or stripped.startswith("* "):
            content = stripped[2:].strip()
            # Check for bold markers
            if "**" in content:
                parts = content.split("**")
                bold_part = parts[1]
                rest = "**".join(parts[2:])
                text = f'<b>{bold_part}</b>{rest}'
            else:
                text = content
            story.append(Paragraph(f'<bullet>•</bullet>{text}', S["bullet"]))
            i += 1
            continue

        # ── Numbered items ──
        if re.match(r'^\d+[\.\)]\s', stripped):
            story.append(Paragraph(stripped, S["body"]))
            i += 1
            continue

        # ── Bold-only line ──
        if stripped.startswith("**") and stripped.endswith("**") and len(stripped) > 6:
            text = stripped.strip("*")
            story.append(Paragraph(f'<b>{text}</b>', S["body"]))
            i += 1
            continue

        # ── Section markers like "---" ──
        if stripped.replace("-", "").strip() == "" and len(stripped) >= 3:
            story.append(HRule())
            i += 1
            continue

        # ── Regular paragraph ──
        # Process inline formatting
        text = process_inline_formatting(stripped)
        if len(stripped) > 3:
            story.append(Paragraph(text, S["body"]))
        i += 1

    flush_blockquote()
    if table_data:
        story.extend(render_table(table_data))

    return story


def process_inline_formatting(text):
    """处理行内格式：粗体、删除线、代码等"""
    # Bold: **text**
    text = re.sub(r'\*\*(.+?)\*\*', r'<b>\1</b>', text)
    # Code: `text`
    text = re.sub(r'`([^`]+)`', r'<font face="Courier" size="9">\1</font>', text)
    return text


def render_table(data):
    """将表格数据渲染为 ReportLab Table"""
    if len(data) < 2:
        return []

    headers = data[0]
    rows = data[1:]

    # Column widths
    n = len(headers)
    page_width = A4[0] - 40*mm  # with margins

    if n == 2:
        col_widths = [page_width * 0.35, page_width * 0.65]
    elif n == 3:
        col_widths = [page_width * 0.25, page_width * 0.35, page_width * 0.40]
    elif n == 4:
        col_widths = [page_width * 0.2, page_width * 0.25, page_width * 0.25, page_width * 0.30]
    else:
        col_widths = [page_width / n] * n

    # Build table data
    table_data = []

    # Header row
    header_cells = [Paragraph(f'<b>{h}</b>', ParagraphStyle(
        "TableHeader", fontName=FONT_BOLD, fontSize=9, leading=13,
        textColor=white, alignment=TA_CENTER,
    )) for h in headers[:n]]
    table_data.append(header_cells)

    # Data rows
    for row in rows:
        cells = [Paragraph(cell_text, ParagraphStyle(
            "TableCell", fontName=FONT_REGULAR, fontSize=9, leading=13,
            textColor=COLOR_BODY,
        )) for cell_text in row[:n]]
        table_data.append(cells)

    # Create table
    t = Table(table_data, colWidths=col_widths, repeatRows=1)

    # Style
    style_commands = [
        ('BACKGROUND', (0, 0), (-1, 0), COLOR_TABLE_HEADER),
        ('TEXTCOLOR', (0, 0), (-1, 0), white),
        ('ALIGN', (0, 0), (-1, 0), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), FONT_BOLD),
        ('FONTSIZE', (0, 0), (-1, -1), 9),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 6),
        ('TOPPADDING', (0, 0), (-1, 0), 6),
        ('GRID', (0, 0), (-1, -1), 0.5, HexColor("#CCCCCC")),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('LEFTPADDING', (0, 0), (-1, -1), 4),
        ('RIGHTPADDING', (0, 0), (-1, -1), 4),
        ('TOPPADDING', (0, 1), (-1, -1), 4),
        ('BOTTOMPADDING', (0, 1), (-1, -1), 4),
    ]

    # Alternating row colors
    for r_idx in range(1, len(table_data)):
        if r_idx % 2 == 0:
            style_commands.append(('BACKGROUND', (0, r_idx), (-1, r_idx), COLOR_TABLE_ALT))

    t.setStyle(TableStyle(style_commands))
    return [t, Spacer(1, 4*mm)]


# ── 封面 ──────────────────────────────────────────────────────
def create_cover():
    """生成封面内容"""
    cover = []
    cover.append(Spacer(1, 60*mm))
    cover.append(Paragraph("极简严明", S["cover_title"]))
    cover.append(Paragraph("全网求职就业避坑终极指南", S["cover_subtitle"]))
    cover.append(Spacer(1, 5*mm))

    # Separator line
    from reportlab.platypus import Flowable
    class CoverLine(Flowable):
        def wrap(self, availWidth, availHeight):
            return 60*mm, 6*mm
        def draw(self):
            self.canv.setStrokeColor(HexColor("#C81E1E"))
            self.canv.setLineWidth(0.6)
            self.canv.line(0, 3*mm, self.width, 3*mm)
    cover.append(CoverLine())

    cover.append(Spacer(1, 10*mm))
    cover.append(Paragraph("AI 整合全网真实案例版  |  v1.0", S["cover_desc"]))
    cover.append(Spacer(1, 8*mm))
    cover.append(Paragraph(
        "适用人群：应届生  |  职场新人  |  转行求职者  |  兼职/实习求职者",
        S["cover_desc"]
    ))
    cover.append(Spacer(1, 5*mm))
    cover.append(Paragraph(
        "高效  ·  简要  ·  严明  ·  直白  ·  不鸡汤  ·  全干货  ·  全是实操要点",
        S["cover_tagline"]
    ))
    cover.append(Spacer(1, 40*mm))
    cover.append(Paragraph("更新日期：2026-05-18  |  持续更新，欢迎贡献真实案例", S["cover_tagline"]))
    return cover


# ── 目录 ──────────────────────────────────────────────────────
def create_toc():
    """生成目录"""
    toc = []
    toc.append(Spacer(1, 10*mm))
    toc.append(Paragraph("目  录", S["h1"]))
    toc.append(Spacer(1, 6*mm))

    entries = [
        ("第一部分", "求职前期：岗位筛选 & 投递避坑"),
        ("第二部分", "面试环节：话术、公司、环境避坑"),
        ("第三部分", "offer & 劳动合同：法律层面致命避坑"),
        ("第四部分", "入职后：职场压榨 & 权益维护避坑"),
        ("第五部分", "特殊人群专属避坑"),
        ("第六部分", "全网真实避坑自查清单"),
        ("附录", "维权渠道 / 法律条文 / 推荐工具"),
    ]

    for num, title in entries:
        toc.append(Paragraph(f"<b>{num}</b>  {title}", ParagraphStyle(
            "TOCEntry", fontName=FONT_BOLD, fontSize=12, leading=22,
            textColor=COLOR_HEADING, spaceBefore=2*mm, spaceAfter=2*mm,
        )))

    toc.append(Spacer(1, 10*mm))
    toc.append(Paragraph(
        '<font color="#999999">详细子目录请见正文。</font>',
        S["cover_tagline"]
    ))
    toc.append(Spacer(1, 5*mm))
    toc.append(Paragraph(
        '<font color="#C81E1E">⚠ 第三部分（劳动合同）为全文最核心内容，签合同前务必逐条核对。</font>',
        S["warning"]
    ))
    return toc


# ── 构建页面模板（带页眉页脚） ───────────────────────────────
class NumberedDocTemplate(SimpleDocTemplate):
    """支持页面编号的文档模板"""

    def afterPage(self):
        pass


# ── 主函数 ────────────────────────────────────────────────────
def main():
    print("=" * 60)
    print("极简严明・求职就业避坑指南 PDF 生成器（ReportLab）")
    print("=" * 60)

    # Read Markdown
    print(f"\n📖 读取内容: {CONTENT_FILE}")
    if not os.path.exists(CONTENT_FILE):
        print(f"❌ 未找到内容文件: {CONTENT_FILE}")
        sys.exit(1)

    with open(CONTENT_FILE, "r", encoding="utf-8") as f:
        md_content = f.read()

    print(f"   内容大小: {len(md_content)} 字符")

    # Build document
    print("\n📄 生成 PDF...")

    doc = SimpleDocTemplate(
        OUTPUT_FILE,
        pagesize=A4,
        leftMargin=20*mm, rightMargin=20*mm,
        topMargin=20*mm, bottomMargin=20*mm,
        title="极简严明・全网求职就业避坑终极指南",
        author="极简严明团队",
    )

    # Build content
    story = []

    print("   → 添加封面...")
    story.extend(create_cover())
    story.append(PageBreak())

    print("   → 添加目录...")
    story.extend(create_toc())
    story.append(PageBreak())

    print("   → 渲染正文...")
    story.extend(parse_markdown(CONTENT_FILE))

    # Generate PDF
    print(f"\n💾 保存 PDF: {OUTPUT_FILE}")
    doc.build(story, onFirstPage=add_header_footer, onLaterPages=add_header_footer)

    # Summary
    file_size = os.path.getsize(OUTPUT_FILE) / (1024 * 1024)
    print(f"\n✅ PDF 生成完成！")
    print(f"   文件: {OUTPUT_FILE}")
    print(f"   大小: {file_size:.1f} MB")

    print("\n" + "=" * 60)


if __name__ == "__main__":
    main()
