import { LanguagesSection } from "../components/LanguagesSection/LanguagesSection";

export const LanguagePage = () => {
    const languagesData = [
        { name: "Español", level: "Nativo" },
        { name: "Inglés", level: "B1", institution: "Trinity College" }
    ];

    return (
        <div className="page">
            <LanguagesSection languages={languagesData} />
        </div>
    );
};