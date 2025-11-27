import { EducationSection } from "../components/EducationSection/EducationSection";

export const EducationPage = () => {
    const educationData = [
        {
            degree: "Máster en programación + Inteligencia Artificial",
            institution: "Eleven Code School",
            modality: "Modalidad Aula Virtual",
            place: "Madrid",
            period: "2024 - Actualmente",
            details: [
                "Tecnologías aprendidas: React, JavaScript, HTML, CSS, GitHub",
                "Desarrollo de proyectos individuales y grupales",
                "Enfoque en buenas prácticas de código, responsive design y accesibilidad"
            ]
        },
        {
            degree: "Grado en Terapia Ocupacional",
            institution: "Facultad de logopedía, Enfermería y Terapia Ocupacional",
            place: "Talavera de la Reina, Toledo",
            modality: "Modalidad Aula Virtual",
            period: "2009 - 2013",
            details: [
                "Promoción de la autonomía personal y participación social",
                "Desarrollo de programas de rehabilitación física, cognitiva y psicosocial",
                "Evaluación de capacidades, limitaciones y entorno del usuario"
            ]
        }
    ];

    return (
        <div className="page">
            <EducationSection educationData={educationData} />
        </div>
    );
};