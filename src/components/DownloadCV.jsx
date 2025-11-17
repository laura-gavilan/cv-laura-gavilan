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
    let y = 40;

    // Nombre y posición
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text(personalInfo.fullNme, 40, y);
    y += 30;

    doc.setFontSize(16);
    doc.setFont("helvetica", "normal");
    doc.text(personalInfo.position, 40, y);
    y += 25;

    // Contacto
    doc.setFontSize(12);
    doc.text(`Email: ${personalInfo.email}`, 40, y);
    y += 15;
    doc.text(`Teléfono: ${personalInfo.phone}`, 40, y);
    y += 15;
    doc.text(`${personalInfo.location}`, 40, y);
    y += 25;

    // Resumen
    doc.setFontSize(14);
    doc.setFont("helvetica", "bold");
    doc.text("Resumen", 40, y);
    y += 18;
    doc.setFont("helvetica", "normal");
    const splitSummary = doc.splitTextToSize(personalInfo.summary, 500);
    doc.text(splitSummary, 40, y);
    y += splitSummary.length * 15 + 10;

    // Experiencia
    doc.setFont("helvetica", "bold");
    doc.text("Experiencia", 40, y);
    y += 18;
    doc.setFont("helvetica", "normal");
    experienceData.forEach((exp) => {
      doc.setFont("helvetica", "bold");
      doc.text(`${exp.title} (${exp.period}) - ${exp.company}`, 40, y);
      y += 15;
      doc.setFont("helvetica", "normal");
      exp.responsabilities.forEach((res) => {
        const lines = doc.splitTextToSize(`• ${res}`, 500);
        doc.text(lines, 50, y);
        y += lines.length * 12;
      });
      y += 10;
    });

    // Educación
    doc.setFont("helvetica", "bold");
    doc.text("Educación", 40, y);
    y += 18;
    doc.setFont("helvetica", "normal");
    doc.text(`${educationData.degree} - ${educationData.institution} (${educationData.period})`, 40, y);
    y += 15;
    educationData.details.forEach((detail) => {
      const lines = doc.splitTextToSize(`• ${detail}`, 500);
      doc.text(lines, 50, y);
      y += lines.length * 12;
    });
    y += 10;

    // Idiomas
    doc.setFont("helvetica", "bold");
    doc.text("Idiomas", 40, y);
    y += 18;
    doc.setFont("helvetica", "normal");
    languagesData.forEach((lang) => {
      const text = lang.institution
        ? `${lang.name} (${lang.level}) - ${lang.institution}`
        : `${lang.name} (${lang.level})`;
      doc.text(text, 50, y);
      y += 15;
    });
    y += 10;

    // Hard Skills
    doc.setFont("helvetica", "bold");
    doc.text("HARD SKILLS", 40, y);
    y += 18;
    doc.setFont("helvetica", "normal");
    doc.text(skillsData.hard.join(", "), 50, y);
    y += 25;

    // Soft Skills
    doc.setFont("helvetica", "bold");
    doc.text("SOFT SKILLS", 40, y);
    y += 18;
    doc.setFont("helvetica", "normal");
    doc.text(skillsData.soft.join(", "), 50, y);
    y += 25;

    // Guardar PDF
    doc.save("LauraGavilan_CV.pdf");
  };

  return (
    <button onClick={handleDownload} className="download-cv-btn">
      Descargar CV
    </button>
  );
};
