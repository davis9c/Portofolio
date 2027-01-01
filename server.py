from datetime import datetime
from io import BytesIO
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from zoneinfo import ZoneInfo

from reportlab.lib import colors
from reportlab.lib.enums import TA_LEFT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle, getSampleStyleSheet
from reportlab.lib.units import mm
from reportlab.pdfbase.pdfmetrics import stringWidth
from reportlab.pdfgen import canvas


HOST = "0.0.0.0"
PORT = 8080
LOCAL_TIMEZONE = ZoneInfo("Asia/Jakarta")


def timestamped_cv():
    generated_at = datetime.now(LOCAL_TIMEZONE)
    timestamp_text = generated_at.strftime("%d-%m-%Y %H:%M:%S WIB")
    filename_timestamp = generated_at.strftime("%Y%m%d-%H%M%S")

    buffer = BytesIO()
    pdf = canvas.Canvas(buffer, pagesize=A4)
    width, height = A4
    margin = 16 * mm
    line_height = 11
    y = height - 18 * mm

    def ensure_page(extra=12):
        nonlocal y
        if y - extra < 16 * mm:
            pdf.showPage()
            y = height - 18 * mm

    def heading(text):
        nonlocal y
        ensure_page(16)
        pdf.setFillColor(colors.HexColor("#4646aa"))
        pdf.setFont("Helvetica-Bold", 11)
        pdf.drawString(margin, y, text.upper())
        y -= 4
        pdf.setStrokeColor(colors.HexColor("#b4b4be"))
        pdf.line(margin, y, width - margin, y)
        y -= 9

    def wrapped_text(text, size=9.5, leading=12, bold=False):
        nonlocal y
        pdf.setFillColor(colors.HexColor("#232a37"))
        pdf.setFont("Helvetica-Bold" if bold else "Helvetica", size)
        max_width = width - (margin * 2)
        words = text.split()
        line = ""
        lines = []

        for word in words:
            candidate = line + (" " if line else "") + word
            if stringWidth(candidate, "Helvetica-Bold" if bold else "Helvetica", size) <= max_width:
                line = candidate
            else:
                if line:
                    lines.append(line)
                line = word
        if line:
            lines.append(line)

        ensure_page(len(lines) * leading)
        for current_line in lines:
            pdf.drawString(margin, y, current_line)
            y -= leading
        y -= 2

    def bullet(text):
        nonlocal y
        ensure_page(16)
        pdf.setFillColor(colors.HexColor("#232a37"))
        pdf.setFont("Helvetica", 9)
        max_width = width - margin * 2 - 5 * mm
        words = text.split()
        line = ""
        lines = []

        for word in words:
            candidate = line + (" " if line else "") + word
            if stringWidth(candidate, "Helvetica", 9) <= max_width:
                line = candidate
            else:
                if line:
                    lines.append(line)
                line = word
        if line:
            lines.append(line)

        pdf.drawString(margin, y, "-")
        for index, current_line in enumerate(lines):
            pdf.drawString(margin + 5 * mm, y - (index * 11), current_line)
        y -= max(11, len(lines) * 11) + 2

    pdf.setTitle("CV ATS - Davis Purwo Aji")
    pdf.setSubject("AI-Assisted Developer, Prompt Engineer, dan Network Engineer")
    pdf.setAuthor("Davis Purwo Aji")
    pdf.setCreator("Portofolio Davis Purwo Aji")

    pdf.setFillColor(colors.HexColor("#18202f"))
    pdf.setFont("Helvetica-Bold", 20)
    pdf.drawString(margin, y, "DAVIS PURWO AJI")
    y -= 7 * mm

    pdf.setFillColor(colors.HexColor("#4646aa"))
    pdf.setFont("Helvetica-Bold", 10)
    pdf.drawString(margin, y, "AI-Assisted Developer | Prompt Engineer | Network Engineer")
    y -= 6 * mm

    pdf.setFillColor(colors.HexColor("#465064"))
    pdf.setFont("Helvetica", 9)
    pdf.drawString(margin, y, "WhatsApp: +62 858-0055-3311 | Email: dvisboy@yahoo.com")
    y -= 4.5 * mm
    pdf.drawString(margin, y, "GitHub: github.com/davis9c | LinkedIn: linkedin.com/in/davis9c")
    y -= 8 * mm

    heading("Ringkasan Profesional")
    wrapped_text(
        "Profesional IT yang teliti dan sistematis dengan pengalaman menangani "
        "infrastruktur jaringan rumah sakit, troubleshooting konektivitas, "
        "konfigurasi perangkat jaringan, monitoring layanan, dan dukungan "
        "operasional teknologi informasi. Saat ini berfokus pada pengembangan "
        "program kecil menggunakan Prompt Engineering dan bantuan AI Agent."
    )

    heading("Keahlian")
    wrapped_text(
        "Prompt Engineering; AI-Assisted Development; AI Agent Workflow; "
        "Network Troubleshooting; LAN, WAN dan WLAN; VLAN dan Routing; "
        "DHCP, DNS dan NAT; Firewall dan VPN; Network Monitoring; "
        "Cabling dan Fiber Optic; IT Asset Management; Incident Handling; "
        "Dokumentasi Topologi; Network Security; Linux dan Virtualisasi."
    )

    heading("Pengalaman")
    wrapped_text("2026 - Sekarang | Network Engineer", 10, 12, True)
    wrapped_text("RSUD AR ROZY", 9.5, 12, True)
    bullet("Mengelola infrastruktur jaringan internal dan melakukan troubleshooting konektivitas.")
    bullet("Melakukan konfigurasi perangkat aktif dan pasif serta monitoring layanan jaringan.")
    bullet("Mendukung ketersediaan sistem IT klinis dan operasional rumah sakit.")

    wrapped_text("2022 - Sekarang | Owner", 10, 12, True)
    wrapped_text("Aji Media", 9.5, 12, True)
    bullet("Mengelola kebutuhan teknologi dan operasional usaha.")

    wrapped_text("2022 | Operator Plus (Mechanic)", 10, 12, True)
    wrapped_text("PT. Penyelesaian Masalah Properti (PTPN X)", 9.5, 12, True)
    bullet("Bekerja di divisi WRAPS pada operasional produksi produk Al Capone Wrap.")

    wrapped_text("2023 - 2024 | Software Tester", 10, 12, True)
    wrapped_text("Subsquid IO", 9.5, 12, True)
    wrapped_text("2023 | Software Tester", 10, 12, True)
    wrapped_text("Sparkle IO", 9.5, 12, True)

    heading("Pendidikan")
    wrapped_text("2014 - 2017 | D3 Teknik Elektronika - Teknik Komputer dan Jaringan", 10, 12, True)
    wrapped_text("Universitas Muhammadiyah Malang", 9.5)
    wrapped_text("2025 - Sekarang | S1 Manajemen", 10, 12, True)
    wrapped_text("Universitas Terbuka", 9.5)

    heading("Fokus Pengembangan")
    bullet("Belajar mandiri melalui YouTube dan membangun program kecil dengan bantuan AI Agent.")
    bullet("Eksplorasi Prompt Engineering, AI Agent Workflow, otomasi tugas, dan prototyping aplikasi.")

    heading("Portofolio Teknis")
    bullet("Segmentasi Jaringan VLAN untuk pemisahan layanan klinis, administrasi, tamu, dan perangkat IT.")
    bullet("Konsep monitoring infrastruktur melalui SNMP, visualisasi status layanan, dan alert gangguan.")
    bullet("Incident handling, pemeliharaan perangkat aktif dan pasif, serta dokumentasi link dan topologi.")
    bullet("Implementasi wireless enterprise: coverage planning, konfigurasi access point, roaming, SSID, dan WPA.")
    bullet("Prototipe aplikasi kecil berbasis AI untuk otomasi dan kebutuhan operasional.")

    pdf.setFillColor(colors.HexColor("#787e8a"))
    pdf.setFont("Helvetica", 7.5)
    pdf.drawString(
        margin,
        8 * mm,
        "Generated: " + timestamp_text + " | Downloaded on request",
    )
    pdf.save()

    return buffer.getvalue(), "CV-ATS-Davis-Purwo-Aji-" + filename_timestamp + ".pdf", timestamp_text


class PortfolioHandler(SimpleHTTPRequestHandler):
    def do_GET(self):
        if self.path.split("?", 1)[0] == "/CV-ATS-Davis-Purwo-Aji.pdf":
            pdf_bytes, filename, timestamp_text = timestamped_cv()
            self.send_response(200)
            self.send_header("Content-Type", "application/pdf")
            self.send_header("Content-Disposition", 'attachment; filename="' + filename + '"')
            self.send_header("Content-Length", str(len(pdf_bytes)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("X-CV-Generated-At", timestamp_text)
            self.end_headers()
            self.wfile.write(pdf_bytes)
            return

        super().do_GET()


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), PortfolioHandler)
    print("Portfolio server running on http://0.0.0.0:8080", flush=True)
    server.serve_forever()
