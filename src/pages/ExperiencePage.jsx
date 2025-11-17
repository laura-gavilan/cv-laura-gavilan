import { ExperienceSection } from "../components/ExperienceSection/ExperienceSection";

export const ExperiencePage = () => {
    const experienceData = [
        {
            title: "Desarrolladora Frontend",
            period: "2024 - actualmente",
            company: "Programación informática",
            organization: "Rocket418",
            responsabilities: [
                "Tecnologías: React, Typescript, HTML, CSS, JavaScript",
                "Scrum y Agile",
                "Arquitectura Hexagonal",
                "GitHub"
            ]
        },

        {
            title: "Terapeuta Ocupacional",
            period: "2015 - 2024",
            company: "Recursos sociosanitarios (salud mental y mayores)",
            organization: "Fundación Pilares, Grupo 5, Cruz Roja, Adespro, Stima, Fundación Sageco",
            responsabilities: [
                "Liderazgo y coordinación de equipos multidisciplinares",
                "Desarrollo de planes de intervención personalizados mediante el modelo de Atención integral y Centrada en la Persona (AICP)",
                "Promoción de la autonomía, participación y calidad de vida de las personas y su entorno",
                "Gestión de comunicación entre profesionales, usuarios y familiares "
            ]
        }
    ];

    return (
        <div className="page">
            <ExperienceSection experiences={experienceData} />
        </div>
    );
};