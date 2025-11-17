import { EducationSection } from "../components/EducationSection/EducationSection";

export const EducationPage = () => {
    const educationData = {
        degree: "Máster en programación + Inteligencia Artificial",
        institution: "Eleven Code School",
        modality: "Modalidad Aula Virtual",
        period: "Junio 2024 - Julio 2025",
        details: [
            "Tecnologías aprendidas: React, JavaScript, HTML, CSS, GitHub",
            "Desarrollo de proyectos individuales y grupales",
            "Enfoque en buenas prácticas de código, responsive design y accesibilidad"
        ]
    };

    return (
        <div className="page">
            <EducationSection {...educationData} />
        </div>
    );
};