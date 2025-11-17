
import { DownloadCV } from "../DownloadCV";
import "./Header.css"

export const Header = ({ fullNme, position, darkMode, toggleDarkMode }) => {
    return (
        <div className="header-container">
            <div className="header-name-position">
                <h1 className='full-name'>{fullNme}</h1>
                <h2 className='position'>{position}</h2>
            </div>

            <div className="header-btn">
                <DownloadCV />

                <button onClick={toggleDarkMode} className="mode-toggle-btn">
                    {darkMode ? "☀️" : "🌙"}
                </button>
            </div>




        </div>
    );
};