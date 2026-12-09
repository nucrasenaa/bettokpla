from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, SimpleDocTemplate, Spacer, Table, TableStyle


ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "output" / "pdf" / "quotation-bettokpla-4500.pdf"
DATE_LABEL = "9 ธันวาคม 2569"

FONT_REGULAR = "/System/Library/Fonts/Supplemental/Tahoma.ttf"
FONT_BOLD = "/System/Library/Fonts/Supplemental/Tahoma Bold.ttf"
pdfmetrics.registerFont(TTFont("ThaiSans", FONT_REGULAR))
pdfmetrics.registerFont(TTFont("ThaiSans-Bold", FONT_BOLD))

PINE = colors.HexColor("#162329")
PINE_LIGHT = colors.HexColor("#33424A")
RUST = colors.HexColor("#B85C42")
FROST = colors.HexColor("#F1EEE6")
PAPER = colors.HexColor("#FAF9F5")
INK = colors.HexColor("#27312D")
MUTED = colors.HexColor("#68716C")
LINE = colors.HexColor("#D6DDD8")

styles = getSampleStyleSheet()
styles.add(ParagraphStyle(
    name="BodyThai", parent=styles["BodyText"], fontName="ThaiSans", fontSize=8.7,
    leading=12.2, textColor=INK, spaceAfter=0,
))
styles.add(ParagraphStyle(
    name="SmallThai", parent=styles["BodyText"], fontName="ThaiSans", fontSize=7.4,
    leading=10.1, textColor=MUTED, spaceAfter=0,
))
styles.add(ParagraphStyle(
    name="HeadingThai", parent=styles["Heading2"], fontName="ThaiSans-Bold", fontSize=11.2,
    leading=14, textColor=PINE, spaceBefore=0, spaceAfter=4,
))
styles.add(ParagraphStyle(
    name="TitleThai", parent=styles["Heading1"], fontName="ThaiSans-Bold", fontSize=19,
    leading=22, textColor=colors.white, alignment=TA_LEFT, spaceAfter=0,
))
styles.add(ParagraphStyle(
    name="HeaderMeta", parent=styles["BodyText"], fontName="ThaiSans", fontSize=8.2,
    leading=11.2, textColor=colors.white, alignment=TA_RIGHT, spaceAfter=0,
))
styles.add(ParagraphStyle(
    name="TableBody", parent=styles["BodyText"], fontName="ThaiSans", fontSize=7.9,
    leading=10.8, textColor=INK, spaceAfter=0,
))
styles.add(ParagraphStyle(
    name="TableBold", parent=styles["BodyText"], fontName="ThaiSans-Bold", fontSize=8.1,
    leading=11, textColor=PINE, spaceAfter=0,
))
styles.add(ParagraphStyle(
    name="Price", parent=styles["BodyText"], fontName="ThaiSans-Bold", fontSize=11.2,
    leading=14, textColor=RUST, alignment=TA_RIGHT, spaceAfter=0,
))
styles.add(ParagraphStyle(
    name="TotalLabel", parent=styles["BodyText"], fontName="ThaiSans-Bold", fontSize=9.5,
    leading=12, textColor=PINE, alignment=TA_RIGHT, spaceAfter=0,
))
styles.add(ParagraphStyle(
    name="TotalPrice", parent=styles["BodyText"], fontName="ThaiSans-Bold", fontSize=16,
    leading=19, textColor=RUST, alignment=TA_RIGHT, spaceAfter=0,
))


def paragraph(text, style):
    return Paragraph(text, style)


def safe(text):
    return escape(text).replace("\n", "<br/>")


def header_footer(canvas, doc):
    canvas.saveState()
    width, height = A4
    canvas.setFillColor(PINE)
    canvas.rect(0, height - 7 * mm, width, 7 * mm, stroke=0, fill=1)
    canvas.setStrokeColor(LINE)
    canvas.setLineWidth(0.5)
    canvas.line(18 * mm, 13 * mm, width - 18 * mm, 13 * mm)
    canvas.setFont("ThaiSans", 7.2)
    canvas.setFillColor(MUTED)
    canvas.drawString(18 * mm, 8 * mm, "Website quotation - BETTOKPLA")
    canvas.drawRightString(width - 18 * mm, 8 * mm, f"หน้า {doc.page}")
    canvas.restoreState()


def build_quote():
    doc = SimpleDocTemplate(
        str(OUTPUT), pagesize=A4, rightMargin=18 * mm, leftMargin=18 * mm,
        topMargin=15 * mm, bottomMargin=18 * mm,
        title="ใบเสนอราคา BETTOKPLA", author="ทีมพัฒนาเว็บไซต์",
    )
    story = []

    header = Table([
        [
            paragraph("ใบเสนอราคา<br/><font name='ThaiSans' size='8.3' color='#C6DCDA'>WEBSITE DEVELOPMENT AND HOSTING</font>", styles["TitleThai"]),
            paragraph(f"เลขที่: QT-2026-021<br/>วันที่: {DATE_LABEL}", styles["HeaderMeta"]),
        ]
    ], colWidths=[116 * mm, 54 * mm])
    header.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), PINE),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 9),
        ("RIGHTPADDING", (0, 0), (-1, -1), 9),
        ("TOPPADDING", (0, 0), (-1, -1), 8),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 8),
        ("LINEBEFORE", (1, 0), (1, 0), 0.7, PINE_LIGHT),
    ]))
    story.extend([header, Spacer(1, 4 * mm)])

    parties = Table([
        [
            paragraph("<font name='ThaiSans-Bold' color='#B85C42'>ผู้เสนอราคา</font><br/>ทีมพัฒนาเว็บไซต์<br/>ออกแบบ พัฒนา และเตรียมระบบสำหรับใช้งานจริง", styles["BodyThai"]),
            paragraph("<font name='ThaiSans-Bold' color='#B85C42'>เสนอราคาให้</font><br/>บริษัท เบตตกปลา จำกัด<br/>BETTOKPLA Co., Ltd.<br/><font name='ThaiSans-Bold' color='#B85C42'>โครงการ:</font> เว็บไซต์แคตตาล็อก BETTOKPLA", styles["BodyThai"]),
        ]
    ], colWidths=[85 * mm, 85 * mm])
    parties.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), FROST),
        ("BOX", (0, 0), (-1, -1), 0.6, LINE),
        ("INNERGRID", (0, 0), (-1, -1), 0.4, LINE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 7),
        ("RIGHTPADDING", (0, 0), (-1, -1), 7),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    story.extend([parties, Spacer(1, 3.5 * mm)])

    story.append(paragraph("รายละเอียดราคา", styles["HeadingThai"]))
    service_table = Table([
        [paragraph("ลำดับ", styles["TableBold"]), paragraph("รายการ", styles["TableBold"]), paragraph("รายละเอียด", styles["TableBold"]), paragraph("ราคา", styles["TableBold"])],
        [
            paragraph("1", styles["TableBody"]),
            paragraph("จัดทำเว็บไซต์", styles["TableBold"]),
            paragraph("ออกแบบ UI/UX และพัฒนาเว็บไซต์ BETTOKPLA ด้วย Next.js และ Tailwind CSS เป็น one-page storefront พร้อมแคตตาล็อกอุปกรณ์ตกปลาจริง 78 รายการ รูปภาพจัดเก็บใน repo ระบบค้นหา กรองตามงานและหมวด และ dialog รายละเอียดสินค้า รองรับมือถือและเดสก์ท็อป", styles["TableBody"]),
            paragraph("4,000 บาท", styles["Price"]),
        ],
        [
            paragraph("2", styles["TableBody"]),
            paragraph("ค่าโฮสต์", styles["TableBold"]),
            paragraph("ตั้งค่าและเตรียมพื้นที่โฮสต์สำหรับนำเว็บไซต์ขึ้นใช้งานตามระบบที่จัดทำให้", styles["TableBody"]),
            paragraph("500 บาท", styles["Price"]),
        ],
    ], colWidths=[13 * mm, 39 * mm, 94 * mm, 24 * mm], repeatRows=1)
    service_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), PINE_LIGHT),
        ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
        ("BOX", (0, 0), (-1, -1), 0.7, LINE),
        ("INNERGRID", (0, 0), (-1, -1), 0.45, LINE),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("ALIGN", (0, 0), (0, -1), "CENTER"),
        ("ALIGN", (3, 0), (3, -1), "RIGHT"),
        ("BACKGROUND", (0, 1), (-1, -1), PAPER),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    story.extend([service_table, Spacer(1, 2.5 * mm)])

    total = Table([[paragraph("รวมเป็นเงินทั้งสิ้น", styles["TotalLabel"]), paragraph("4,500 บาท", styles["TotalPrice"])]], colWidths=[130 * mm, 40 * mm])
    total.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), FROST),
        ("BOX", (0, 0), (-1, -1), 0.8, RUST),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("LEFTPADDING", (0, 0), (-1, -1), 8),
        ("RIGHTPADDING", (0, 0), (-1, -1), 8),
        ("TOPPADDING", (0, 0), (-1, -1), 6),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 6),
    ]))
    story.extend([total, paragraph("(สี่พันห้าร้อยบาทถ้วน)", ParagraphStyle("Baht", parent=styles["SmallThai"], alignment=TA_RIGHT, textColor=RUST, leading=9)), Spacer(1, 2.5 * mm)])

    story.append(paragraph("ขอบเขตงานที่รวมในค่าบริการ", styles["HeadingThai"]))
    scope_items = [
        "ออกแบบ UI และธีมเฉพาะสำหรับ BETTOKPLA",
        "พัฒนาด้วย Next.js และ Tailwind CSS",
        "แคตตาล็อกอุปกรณ์ตกปลา 78 รายการพร้อมรูป local",
        "ระบบค้นหา กรองหมวด และ dialog รายละเอียด",
        "รองรับมือถือ แท็บเล็ต และเดสก์ท็อป",
        "ตั้งค่า SEO พื้นฐาน Open Graph, sitemap และ robots",
    ]
    scope_table = Table([
        [paragraph(f"- {safe(scope_items[i])}", styles["SmallThai"]), paragraph(f"- {safe(scope_items[i + 3])}", styles["SmallThai"])]
        for i in range(3)
    ], colWidths=[85 * mm, 85 * mm])
    scope_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#FCFCFA")),
        ("BOX", (0, 0), (-1, -1), 0.5, LINE),
        ("INNERGRID", (0, 0), (-1, -1), 0.3, colors.HexColor("#E7EDE9")),
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 6),
        ("RIGHTPADDING", (0, 0), (-1, -1), 6),
        ("TOPPADDING", (0, 0), (-1, -1), 3),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
    ]))
    story.extend([scope_table, Spacer(1, 2.5 * mm)])

    story.append(paragraph("เงื่อนไขและหมายเหตุ", styles["HeadingThai"]))
    notes = [
        "ค่าบริการจัดทำเว็บไซต์ 4,000 บาท และค่าโฮสต์ 500 บาท รวมทั้งสิ้น 4,500 บาท",
        "ไม่รวมค่าจดโดเมน ค่าบริการจากผู้ให้บริการภายนอก ค่าโฆษณา และงานระบบเพิ่มเติมนอกขอบเขต",
        "ข้อมูลสินค้า ราคา และสต็อกในเว็บไซต์เดโมควรตรวจสอบกับเจ้าของร้านก่อนใช้งานจริง",
        "ใบเสนอราคานี้มีอายุ 15 วัน และกำหนดการส่งมอบเป็นไปตามข้อมูลที่ลูกค้าจัดส่งให้ครบถ้วน",
    ]
    note_table = Table([[paragraph(f"{i + 1}. {safe(note)}", styles["SmallThai"])] for i, note in enumerate(notes)], colWidths=[170 * mm])
    note_table.setStyle(TableStyle([
        ("BACKGROUND", (0, 0), (-1, -1), colors.HexColor("#F8FAF8")),
        ("BOX", (0, 0), (-1, -1), 0.5, LINE),
        ("LEFTPADDING", (0, 0), (-1, -1), 7),
        ("RIGHTPADDING", (0, 0), (-1, -1), 7),
        ("TOPPADDING", (0, 0), (-1, -1), 2),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 2),
    ]))
    story.extend([note_table, Spacer(1, 3 * mm)])

    signatures = Table([
        [
            paragraph("ลงชื่อผู้เสนอราคา<br/><br/>____________________________<br/>วันที่ ______ / ______ / ______", styles["SmallThai"]),
            paragraph("ลงชื่อผู้อนุมัติ / ลูกค้า<br/><br/>____________________________<br/>วันที่ ______ / ______ / ______", styles["SmallThai"]),
        ]
    ], colWidths=[85 * mm, 85 * mm])
    signatures.setStyle(TableStyle([
        ("VALIGN", (0, 0), (-1, -1), "TOP"),
        ("LEFTPADDING", (0, 0), (-1, -1), 2),
        ("RIGHTPADDING", (0, 0), (-1, -1), 2),
    ]))
    story.append(signatures)

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    doc.build(story, onFirstPage=header_footer, onLaterPages=header_footer)
    return OUTPUT


if __name__ == "__main__":
    print(build_quote())
