// src/components/DownloadCV.jsx
import { jsPDF } from "jspdf";
import { personalInfo, experienceData, educationData, languagesData } from "../data/cvData";

export const DownloadCV = () => {
  const skillsData = {
    hard: ["HTML5", "CSS3", "JavaScript", "React", "VSCode", "GitHub"],
    soft: [
      "Trabajo en equipo",
      "Comunicación efectiva",
      "Resolución de problemas",
      "Adaptabilidad",
      "Pensamiento analítico",
      "Planificación"
    ]
  };

  const handleDownload = () => {
    const doc = new jsPDF({ unit: "pt", format: "a4" });

    const marginLeft = 50;
    const marginRight = 545;
    const pageWidth = 595;
    const contentWidth = pageWidth - marginLeft * 2;

    let y = 50;
    const lineHeight = 16;
    const sectionSpacing = 35;

    const checkPageBreak = (extraSpace = 0) => {
      if (y + extraSpace > 800) {
        doc.addPage();
        y = 50;
      }
    };

    // ================= HEADER =================
    doc.setFont("helvetica", "bold");
    doc.setFontSize(24);
    doc.text(personalInfo.fullNme, marginLeft, y);
    y += 28;

    doc.setFontSize(16);
    doc.setFont("helvetica", "normal");
    doc.text(personalInfo.position, marginLeft, y);
    y += 20;

    doc.setFontSize(12);
    doc.text(`Email: ${personalInfo.email}`, marginLeft, y);
    y += lineHeight;
    doc.text(`Teléfono: ${personalInfo.phone}`, marginLeft, y);
    y += lineHeight;
    doc.text(`${personalInfo.location}`, marginLeft, y);

    y += sectionSpacing;

    // ================= RESUMEN =================
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("Perfil Profesional", marginLeft, y);
    y += 20;

    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    const summaryLines = doc.splitTextToSize(personalInfo.summary, contentWidth);
    doc.text(summaryLines, marginLeft, y);
    y += summaryLines.length * lineHeight + sectionSpacing;

    // ================= EXPERIENCIA =================
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("Experiencia Laboral", marginLeft, y);
    y += 25;

    experienceData.forEach((exp) => {
      checkPageBreak(120);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text(`${exp.title} - ${exp.company}`, marginLeft, y);
      y += 16;

      doc.setFont("helvetica", "italic");
      doc.setFontSize(11);
      doc.text(exp.period, marginLeft, y);
      y += 18;

      doc.setFont("helvetica", "normal");
      exp.responsabilities.forEach((res) => {
        const lines = doc.splitTextToSize(`• ${res}`, contentWidth - 10);
        doc.text(lines, marginLeft + 10, y);
        y += lines.length * lineHeight;
      });

      y += 15;
    });

    y += sectionSpacing - 10;

    // ================= EDUCACION =================
    educationData?.forEach((edu) => {
      checkPageBreak(100);

      doc.setFont("helvetica", "bold");
      doc.setFontSize(13);
      doc.text(edu.degree, marginLeft, y);
      y += 16;

      const eduInfo = [
        edu.institution,
        edu.modality,
        edu.place,
        edu.period
      ].filter(Boolean).join(" - ");

      doc.setFont("helvetica", "italic");
      doc.setFontSize(11);
      doc.text(eduInfo, marginLeft, y);
      y += 18;

      doc.setFont("helvetica", "normal");
      edu.details?.forEach((detail) => {
        const lines = doc.splitTextToSize(`• ${detail}`, contentWidth - 10);
        doc.text(lines, marginLeft + 10, y);
        y += lines.length * lineHeight;
      });

      y += 20;
    });


    // ================= IDIOMAS =================
    checkPageBreak(80);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("Idiomas", marginLeft, y);
    y += 20;

    doc.setFont("helvetica", "normal");
    languagesData.forEach((lang) => {
      const text = lang.institution
        ? `${lang.name} - ${lang.level} (${lang.institution})`
        : `${lang.name} - ${lang.level}`;
      doc.text(`• ${text}`, marginLeft + 10, y);
      y += lineHeight + 2;
    });

    y += sectionSpacing;

    // ================= SKILLS =================
    checkPageBreak(120);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(15);
    doc.text("Habilidades Técnicas", marginLeft, y);
    y += 18;

    doc.setFont("helvetica", "normal");
    const hardLines = doc.splitTextToSize(skillsData.hard.join("  •  "), contentWidth);
    doc.text(hardLines, marginLeft, y);
    y += hardLines.length * lineHeight + 20;

    doc.setFont("helvetica", "bold");
    doc.text("Habilidades Blandas", marginLeft, y);
    y += 18;

    doc.setFont("helvetica", "normal");
    const softLines = doc.splitTextToSize(skillsData.soft.join("  •  "), contentWidth);
    doc.text(softLines, marginLeft, y);

    // ================= GUARDAR =================
    doc.save("LauraGavilan_CV.pdf");
  };

  return (
    <button onClick={handleDownload} className="download-cv-btn">
      Descargar CV
    </button>
  );
};
