import fs from "node:fs";
import path from "node:path";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";

async function generateResume() {
  const doc = await PDFDocument.create();
  doc.setTitle("K. Siva Ganesh - Chemical Engineering Resume");
  doc.setAuthor("K. Siva Ganesh");
  doc.setSubject("Academic and Engineering Resume - KPR Institute of Engineering and Technology");
  doc.setCreator("K. Siva Ganesh Portfolio Generator");

  // Standard A4 portrait (595.28 x 841.89 pt)
  const pageWidth = 595.28;
  const pageHeight = 841.89;
  const page = doc.addPage([pageWidth, pageHeight]);

  const fontRegular = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);

  // Strict 8-color RCB-inspired palette
  const royalRed = rgb(200 / 255, 16 / 255, 46 / 255); // #C8102E
  const crimson = rgb(215 / 255, 25 / 255, 32 / 255); // #D71920
  const richBlack = rgb(11 / 255, 11 / 255, 13 / 255); // #0B0B0D
  const charcoal = rgb(23 / 255, 23 / 255, 25 / 255); // #171719
  const deepNavy = rgb(20 / 255, 33 / 255, 61 / 255); // #14213D
  const electricBlue = rgb(29 / 255, 78 / 255, 216 / 255); // #1D4ED8
  const pureWhite = rgb(1, 1, 1); // #FFFFFF
  const softGrey = rgb(161 / 255, 161 / 255, 170 / 255); // #A1A1AA

  const marginX = 42;
  const contentWidth = pageWidth - marginX * 2;

  // Clean White Paper Background
  page.drawRectangle({
    x: 0,
    y: 0,
    width: pageWidth,
    height: pageHeight,
    color: pureWhite,
  });

  // Top Header Banner in Rich Black + Deep Navy accent
  const headerHeight = 112;
  page.drawRectangle({
    x: 0,
    y: pageHeight - headerHeight,
    width: pageWidth,
    height: headerHeight,
    color: richBlack,
  });
  page.drawRectangle({
    x: 0,
    y: pageHeight - headerHeight,
    width: pageWidth,
    height: 3.5,
    color: royalRed,
  });
  page.drawRectangle({
    x: marginX,
    y: pageHeight - 24,
    width: 44,
    height: 3,
    color: crimson,
  });

  page.drawText("K. SIVA GANESH", {
    x: marginX,
    y: pageHeight - 46,
    size: 21,
    font: fontBold,
    color: pureWhite,
  });

  page.drawText("Chemical Engineering — First Year  |  KPR Institute of Engineering and Technology, Coimbatore", {
    x: marginX,
    y: pageHeight - 63,
    size: 9.75,
    font: fontBold,
    color: softGrey,
  });

  page.drawText(
    "Location: Nagapattinam, Tamil Nadu, India   |   Phone: +91 7010482764 / +91 9443526780",
    {
      x: marginX,
      y: pageHeight - 79,
      size: 8.75,
      font: fontRegular,
      color: pureWhite,
    }
  );

  page.drawText(
    "Email: 26ch048@kpriet.ac.in  |  sivirat0203@gmail.com   •   GitHub: github.com/sivirat0203",
    {
      x: marginX,
      y: pageHeight - 93,
      size: 8.5,
      font: fontRegular,
      color: pureWhite,
    }
  );

  page.drawText(
    "LinkedIn: linkedin.com/in/siva-ganesh-k-227a28438   •   Portfolio: https://sivirat0203.github.io/",
    {
      x: marginX,
      y: pageHeight - 105,
      size: 8.25,
      font: fontRegular,
      color: softGrey,
    }
  );

  let y = pageHeight - headerHeight - 18;

  const wrapText = (text, font, size, maxWidth) => {
    const words = text.split(/\s+/);
    const lines = [];
    let current = "";
    for (const word of words) {
      const candidate = current ? `${current} ${word}` : word;
      if (font.widthOfTextAtSize(candidate, size) <= maxWidth) {
        current = candidate;
      } else {
        if (current) lines.push(current);
        current = word;
      }
    }
    if (current) lines.push(current);
    return lines;
  };

  const drawTextLines = (lines, x, startY, font, size, color, lineHeight = 12.5) => {
    let cursorY = startY;
    for (const line of lines) {
      page.drawText(line, { x, y: cursorY, size, font, color });
      cursorY -= lineHeight;
    }
    return cursorY;
  };

  const drawSectionHeader = (title) => {
    y -= 4;
    page.drawRectangle({
      x: marginX,
      y: y - 1,
      width: 3,
      height: 10,
      color: royalRed,
    });
    page.drawText(title.toUpperCase(), {
      x: marginX + 8,
      y,
      size: 9.75,
      font: fontBold,
      color: deepNavy,
    });
    y -= 5;
    page.drawLine({
      start: { x: marginX, y },
      end: { x: pageWidth - marginX, y },
      thickness: 0.85,
      color: softGrey,
    });
    y -= 12;
  };

  const drawBulletItem = (lead, detail) => {
    page.drawText("•", { x: marginX + 3, y, size: 9.75, font: fontBold, color: royalRed });
    if (lead) {
      const leadLabel = `${lead}:`;
      const leadWidth = fontBold.widthOfTextAtSize(leadLabel, 9.1) + 4.5;
      const firstLineWidth = contentWidth - 14 - leadWidth;
      const words = detail.split(/\s+/);
      let firstLine = "";
      let consumed = 0;
      for (const word of words) {
        const candidate = firstLine ? `${firstLine} ${word}` : word;
        if (fontRegular.widthOfTextAtSize(candidate, 9.1) <= firstLineWidth) {
          firstLine = candidate;
          consumed += 1;
        } else {
          break;
        }
      }
      page.drawText(leadLabel, { x: marginX + 13, y, size: 9.1, font: fontBold, color: deepNavy });
      if (firstLine) {
        page.drawText(firstLine, {
          x: marginX + 13 + leadWidth,
          y,
          size: 9.1,
          font: fontRegular,
          color: charcoal,
        });
      }
      y -= 13;
      const remainingText = words.slice(consumed).join(" ");
      if (remainingText) {
        const restLines = wrapText(remainingText, fontRegular, 9.1, contentWidth - 14);
        y = drawTextLines(restLines, marginX + 13, y, fontRegular, 9.1, charcoal, 13);
      }
    } else {
      const lines = wrapText(detail, fontRegular, 9.1, contentWidth - 14);
      y = drawTextLines(lines, marginX + 13, y, fontRegular, 9.1, charcoal, 13);
    }
    y -= 4;
  };

  // Professional Summary
  drawSectionHeader("Professional Summary");
  const summary =
    "First-year Chemical Engineering student with a foundation in chemistry, calculus and problem-solving. Interested in applying classroom knowledge to practical engineering challenges, learning through hands-on projects and contributing positively to collaborative teams. Seeking an opportunity to gain early industry exposure.";
  const summaryLines = wrapText(summary, fontRegular, 9, contentWidth);
  y = drawTextLines(summaryLines, marginX, y, fontRegular, 9, charcoal, 12.5);
  y -= 4;

  // Education
  drawSectionHeader("Education");
  const educationRecords = [
    {
      title: "Chemical Engineering — First Year",
      institution: "KPR Institute of Engineering and Technology, Coimbatore",
      rightMeta: "2026–Present",
    },
    {
      title: "HSC (+2)",
      institution: "Nivetha Matric Hr. Sec. School",
      rightMeta: "2025–2026  |  85.8%",
    },
    {
      title: "HSC (+1)",
      institution: "Nivetha Matric Hr. Sec. School",
      rightMeta: "2024–2025  |  87.2%",
    },
    {
      title: "SSLC",
      institution: "Nivetha Matric Hr. Sec. School",
      rightMeta: "2023–2024  |  86.8%",
    },
  ];

  for (const edu of educationRecords) {
    page.drawText(edu.title, { x: marginX, y, size: 9.25, font: fontBold, color: richBlack });
    const metaWidth = fontBold.widthOfTextAtSize(edu.rightMeta, 8.75);
    page.drawText(edu.rightMeta, {
      x: pageWidth - marginX - metaWidth,
      y,
      size: 8.75,
      font: fontBold,
      color: electricBlue,
    });
    y -= 11;
    page.drawText(edu.institution, { x: marginX, y, size: 8.5, font: fontRegular, color: charcoal });
    y -= 13;
  }

  // Projects & Innovation
  drawSectionHeader("Projects & Innovation");
  const projects = [
    ["Waste to Wealth", "Developed a laboratory process for producing biodiesel from waste cooking oil."],
    [
      "Smart India Hackathon (SIH)",
      "Participated in a national-level hackathon focused on solving real-world challenges within a team.",
    ],
    [
      "Flood Control System",
      "Designed a concept for automated flood monitoring and drainage control to support urban safety.",
    ],
    [
      "Smart Rainwater Harvesting",
      "Conceptualized an intelligent rainwater collection, filtration and storage system.",
    ],
    [
      "Pollution-Reduced Crackers",
      "Explored chemical-formulation approaches intended to reduce particulate matter and harmful gas emissions.",
    ],
  ];
  for (const [title, desc] of projects) {
    drawBulletItem(title, desc);
  }
  y -= 2;

  // Technical & Professional Skills
  drawSectionHeader("Technical & Professional Skills");
  const skillRows = [
    ["Programming Languages:", "C, C++, Python"],
    ["Productivity Tools:", "MS Word, PowerPoint, Excel"],
    ["Core Strengths:", "Communication, Teamwork, Leadership, Time Management, Problem-Solving"],
  ];
  for (const [label, value] of skillRows) {
    page.drawText(label, { x: marginX, y, size: 8.9, font: fontBold, color: deepNavy });
    page.drawText(value, { x: marginX + 122, y, size: 8.9, font: fontRegular, color: charcoal });
    y -= 13;
  }
  y -= 2;

  // Courses, Workshops & Participation
  drawSectionHeader("Courses, Workshops & Participation");
  const courses = [
    [
      "Introduction to Copilot for Startups",
      "Simplilearn course completion; Microsoft course content (20 November 2026).",
    ],
    [
      "Get Started with Databricks for Business Leaders",
      "Simplilearn course completion (19 November 2026).",
    ],
    ["Hands-Only CPR", "American Heart Association participation certificate (19 November 2026)."],
    [
      "Copyrights & Trademark Workshop",
      "E-Summit '26, PSG College of Arts & Science (28 September 2026).",
    ],
    ["CINERECAP 4.0", "Participation, NAADAKALAYA – Drama Club, KPRIET (26 September 2026)."],
  ];
  for (const [title, meta] of courses) {
    drawBulletItem(title, meta);
  }
  y -= 2;

  // Achievements & Activities
  drawSectionHeader("Achievements & Activities");
  drawBulletItem("Athletics", "Participates in 1500 m and 3000 m track events.");
  drawBulletItem("Sports", "Winner, Intra-School Volleyball Championship.");
  drawBulletItem("Project Showcase", "Selected presenter for the Waste to Wealth project.");

  // Footer
  page.drawLine({
    start: { x: marginX, y: 36 },
    end: { x: pageWidth - marginX, y: 36 },
    thickness: 0.75,
    color: softGrey,
  });
  page.drawText(
    "K. Siva Ganesh  |  B.E. Chemical Engineering (First Year)  |  KPR Institute of Engineering and Technology",
    {
      x: marginX,
      y: 23,
      size: 8,
      font: fontRegular,
      color: charcoal,
    }
  );

  const pdfBytes = await doc.save();
  const outDir = path.join(process.cwd(), "public", "assets", "resume");
  fs.mkdirSync(outDir, { recursive: true });
  const outPath = path.join(outDir, "K_Siva_Ganesh_Resume.pdf");
  fs.writeFileSync(outPath, pdfBytes);
  console.log(`Generated resume PDF at ${outPath} (${pdfBytes.length} bytes, final y=${y.toFixed(1)})`);
  if (y < 42) {
    throw new Error(`PDF content overflowed margin! final y=${y.toFixed(1)} < 42`);
  }
}

generateResume().catch((err) => {
  console.error("Failed to generate resume PDF:", err);
  process.exit(1);
});
