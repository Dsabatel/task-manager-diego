import styles from './Sidebar.module.css';

const Sidebar = () => {
    return (
        <aside className={styles.sidebar}>
            <h2 className={styles.title}>Your projects</h2>
            <button className={styles.addButton}>+ Add Project</button>
        </aside>
    );
}
export default Sidebar;