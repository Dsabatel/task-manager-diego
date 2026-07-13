import { useRef } from 'react';

import styles from './ProjectSelected.module.css';

const ProjectSelected = ({ projectSelected, projects, handleDeleteProject, handleNewTask, handleDeleteTask }) => {
    const task = useRef(null);

    const project = projects.find(p => p.id === projectSelected);

    // Formateamos la fecha (ej: Dec 29, 2024)
    const formattedDate = new Date(project.date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        timeZone: 'UTC'
    });

    const onAddTask = () => {
        handleNewTask(projectSelected, task.current.value)
        task.current.value = '';
    }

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
                    <input ref={task} type="text" className={styles.taskInput} />
                    <button className={styles.addTaskButton} onClick={onAddTask} >Add Task</button>
                </div>

                <ul className={styles.tasksList}>
                    {project.tasks.length !== 0 ? (
                        project.tasks.map((t) => {
                            return (
                                <li key={t.id} className={styles.taskItem}>
                                    <span>{t.text}</span>
                                    <button className={styles.clearButton} onClick={() => handleDeleteTask(t.id, projectSelected)} >Clear</button>
                                </li>
                            );
                        })
                    ) : (
                        <p>You haven't added any tasks yet!</p>
                    )}
                </ul>
            </section>
        </div>
    );
}
export default ProjectSelected;