import styles from './Sidebar.module.css';

const Sidebar = ({ handleView }) => {
    return (
        <aside className={styles.sidebar}>
            <h2 className={styles.title}>Your projects</h2>
            <button onClick={() => handleView('NewProject')} className={styles.addButton}>+ Add Project</button>
        </aside>
    );
}
export default Sidebar;