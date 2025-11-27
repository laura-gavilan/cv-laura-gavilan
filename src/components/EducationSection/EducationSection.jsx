import "./EducationSection.css";

export const EducationSection = ({ educationData = [] }) => {
    return (
        <section className="education">
            <div className="education-container">
                <h1>FORMACIÓN</h1>

                {educationData.map((edu, index) => (
                    <div className="education-item" key={index}>
                        <h3>{edu.degree}</h3>

                        <div className="education-meta">
                            <span>{edu.institution}</span>
                            {edu.modality && <span>{edu.modality}</span>}
                            {edu.place && <span>{edu.place}</span>}
                            <span>{edu.period}</span>
                        </div>

                        <ul>
                            {edu.details?.map((item, i) => (
                                <li key={i}>{item}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};
