import { personalInfo } from "../data/cvData";
import { ContactInfo } from "../components/ContactInfo/ContactInfo";

export const ContactPage = () => {
    return (
        <div className="contact-page">
            <ContactInfo
                email={personalInfo.email}
                phone={personalInfo.phone}
                location={personalInfo.location}
                summary={personalInfo.summary}
            />
        </div>
    );
};