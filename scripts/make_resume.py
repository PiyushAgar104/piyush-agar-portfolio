from fpdf import FPDF

INK = (14, 13, 11)
SIGNAL = (255, 77, 0)
GREY = (110, 106, 98)

pdf = FPDF(format="A4")
pdf.set_auto_page_break(True, margin=18)
pdf.add_page()
pdf.set_margins(20, 20, 20)

pdf.set_font("helvetica", "B", 30)
pdf.set_text_color(*INK)
pdf.cell(0, 12, "PIYUSH AGAR", new_x="LMARGIN", new_y="NEXT")
pdf.set_font("helvetica", "", 10.5)
pdf.set_text_color(*SIGNAL)
pdf.cell(0, 8, "AI/ML DEVELOPER  -  DATA ANALYST  -  FULL-STACK DEVELOPER", new_x="LMARGIN", new_y="NEXT")
pdf.set_draw_color(*INK)
pdf.set_line_width(0.6)
pdf.line(20, 42, 190, 42)
pdf.ln(10)

def section(title, body_lines):
    pdf.set_font("helvetica", "B", 11)
    pdf.set_text_color(*SIGNAL)
    pdf.cell(0, 7, title, new_x="LMARGIN", new_y="NEXT")
    pdf.set_font("helvetica", "", 10.5)
    pdf.set_text_color(*INK)
    for line in body_lines:
        pdf.multi_cell(0, 6, line, new_x="LMARGIN", new_y="NEXT")
    pdf.ln(4)

section("SUMMARY", [
    "Developer working at the intersection of AI, data and software engineering.",
    "Builds intelligent applications, analyzes data to uncover insights, and turns",
    "ideas into practical digital products.",
])

section("EDUCATION", [
    "B.Tech - Artificial Intelligence & Data Science",
    "Poornima University",
])

section("SELECTED PROJECTS", [
    "1. Social Media Analysis AI  -  https://social-media-analysis-ai.vercel.app/",
    "   GitHub: https://github.com/PiyushAgar104/Social-Media-Analysis",
    "   Social-media intelligence platform: multi-platform feeds, rumour and",
    "   high-risk content detection, trend momentum, sentiment and live dashboards.",
    "",
    "2. DataLens AI  -  https://data-lens-ai-project.vercel.app/",
    "   AI-powered analytics platform: ingest CSV/Excel/JSON/SQL/MongoDB/API data,",
    "   automatic cleaning, dashboards, forecasts and narrative business insights.",
    "",
    "3. God's Eye - AI Crime Detection  -  https://godseye-system.vercel.app/",
    "   Surveillance system: real-time image/video analysis across cameras, risk",
    "   scoring and suspicious-activity alerts.",
])

section("SKILLS", [
    "Languages: Java, Python, SQL, R, HTML, CSS",
    "AI / Data: Machine Learning, Pandas, NumPy, OpenCV, YOLO workflows",
    "Web: React, JavaScript",
    "Tools: Git, GitHub, Linux, Vercel",
])

section("ACHIEVEMENTS & ACTIVITIES", [
    "Campus Ambassador - IIT Roorkee E-Cell",
    "Open-source contributions",
    "Hackathons and verified achievements",
    "Internships, technical programs and certifications",
])

pdf.set_font("helvetica", "I", 8)
pdf.set_text_color(*SIGNAL)
pdf.set_y(-22)
pdf.cell(0, 6, "DRAFT PLACEHOLDER - replace with your original resume PDF", align="C", new_x="LMARGIN", new_y="NEXT")

pdf.output("/app/frontend/public/Piyush_Agar_Resume.pdf")
print("resume pdf generated")
