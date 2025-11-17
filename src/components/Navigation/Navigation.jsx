import { NavLink } from "react-router-dom";

const sections = [
    { path: "/experience", label: "Experiencia" },
    { path: "/education", label: "Formación" },
    { path: "/skills", label: "Habilidades" },
    { path: "/languages", label: "Idiomas" },
    { path: "/all", label: "Ver toda la información" },
];

export const Navigation = () => {
    return (
        <nav className="nav">
            <ul>
                {sections.map((section) => (
                    <li key={section.path}>
                        <NavLink
                            to={section.path}
                            className={({ isActive }) =>
                                isActive ? "active-link" : "inactive-link"
                            }
                            end={section.path === "/"} // Para que "/" solo sea activo en la raíz
                        >
                            {section.label}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
};