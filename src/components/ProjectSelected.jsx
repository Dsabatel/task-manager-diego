import styles from './ProjectSelected.module.css';

const ProjectSelected = ({ projectSelected, projects, handleDeleteProject }) => {
    const project = projects.find(p => p.id === projectSelected);

    // Formateamos la fecha (ej: Dec 29, 2024)
    const formattedDate = new Date(project.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC'
    });

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <div className={styles.titleRow}>
                    <h1 className={styles.title}>{project.title}</h1>
                    <button className={styles.deleteButton} onClick={() => handleDeleteProject(projectSelected)} >Delete</button>
                </div>
                <p className={styles.date}>{formattedDate}</p>
                <p className={styles.description}>{project.description}</p>
            </header>

            <section className={styles.tasksSection}>
                <h2 className={styles.tasksTitle}>Tasks</h2>

                <div className={styles.addTaskRow}>
                    <input type="text" className={styles.taskInput} />
                    <button className={styles.addTaskButton}>Add Task</button>
                </div>

                <ul className={styles.tasksList}>
                    <li className={styles.taskItem}>
                        <span>Learn advanced concepts</span>
                        <button className={styles.clearButton}>Clear</button>
                    </li>
                    <li className={styles.taskItem}>
                        <span>Learn the basics</span>
                        <button className={styles.clearButton}>Clear</button>
                    </li>
                </ul>
            </section>
        </div>
    );
}
export default ProjectSelected;