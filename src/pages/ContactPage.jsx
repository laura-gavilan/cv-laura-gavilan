import { personalInfo } from './../data/cvData';

export const ContactPage = () => {
    return (
        <div>
            <div className='contact-info-page'>
                <p>Email: {personalInfo.email}</p>
                <p>Teléfono: {personalInfo.phone}</p>
                <p>Ubicación: {personalInfo.location}</p>
            </div>

            <div className='summary'>
                <p>{personalInfo.summary}</p>
            </div>

        </div>
    );
};