import styles from './Sidebar.module.css';

const Sidebar = ({ handleView, projectSelected, projects, onSelectProject }) => {
    return (
        <aside className={styles.sidebar}>
            <h2 className={styles.title}>Your projects</h2>
            <button onClick={() => handleView('NewProject')} className={styles.addButton}>+ Add Project</button>
            <menu className={styles.projectsMenu}>
                {
                    projects.map((project) => {
                        const isSelected = project.id === projectSelected;
                        const buttonClass = isSelected ? styles.activeButton : styles.projectButton;

                        return (
                            <li key={project.id}>
                                <button
                                    onClick={() => onSelectProject(project.id)}
                                    className={buttonClass}
                                >
                                    {project.title}
                                </button>
                            </li>
                        );
                    })
                }
            </menu>
        </aside>
    );
}
export default Sidebar;