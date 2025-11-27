import "./ContactInfo.css";
import emailIcon from "../../media/images/emailIcon.png";
import phoneIcon from "../../media/images/phoneI.png";
import locationIcon from "../../media/images/locationI.png";
import githubIcon from "../../media/images/github.png";
import linkedinIcon from "../../media/images/linkedinI.png";

export const ContactInfo = ({ summary, location, email, phone }) => {
    return (
        <div className="contact-info">
            <div className="info">
                <p><img src={emailIcon} alt="Email" />{email}</p>
                <p><img src={phoneIcon} alt="Teléfono" />{phone}</p>
                <p><img src={locationIcon} alt="Ubicación" />{location}</p>
            </div>

            <div className="info-img-summary">
                <div className="social-icons">
                    <a href="https://github.com/laura-gavilan" target="_blank" rel="noopener noreferrer">
                        <img src={githubIcon} alt="GitHub" />
                    </a>
                    <a href="https://www.linkedin.com/in/laura-gavilán-sabiote-63360712b" target="_blank" rel="noopener noreferrer">
                        <img src={linkedinIcon} alt="LinkedIn" />
                    </a>
                </div>
                <div className="summary">
                    <p>{summary}</p>
                </div>
            </div>
        </div>
    );
};
