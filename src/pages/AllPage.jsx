import { ViewAll } from "../components/ViewAll/ViewAll"
import { educationData, experienceData, languagesData } from "../data/cvData"

export const AllPage = () => {
    return (
        <div className="page">
            <ViewAll 
            experience={experienceData}
            education={educationData}
            languages={languagesData} />
        </div>
    );
};