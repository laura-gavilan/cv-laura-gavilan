import { ExperienceSection } from '../ExperienceSection/ExperienceSection';
import { EducationSection } from "../EducationSection/EducationSection";
import { SkillsSection } from "../SkillsSection/SkillsSection";
import { LanguagesSection } from "../LanguagesSection/LanguagesSection";
import { educationData } from '../../data/cvData';



export const ViewAll = ({ experience, languages }) => {
    return (
        <div className="all-sections">
            <ExperienceSection experiences={experience} />

            <EducationSection educationData={educationData} />

            <SkillsSection />

            <LanguagesSection languages={languages} />
        </div>
    );
};