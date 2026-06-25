import styles from './NewProject.module.css';

const NewProject = ({ handleView }) => {
  return (
    <section className={styles.formContainer}>
      <menu className={styles.actionsMenu}>
        <li><button onClick={() => handleView('NoProjectSelected')} className={styles.cancelButton}>Cancel</button></li>
        <li><button onClick={() => handleView('ProjectSelected')} className={styles.saveButton}>Save</button></li>
      </menu>
      
      <form>
        <p className={styles.inputGroup}>
          <label className={styles.label}>Title</label>
          <input className={styles.input} type="text" />
        </p>
        <p className={styles.inputGroup}>
          <label className={styles.label}>Description</label>
          <textarea className={styles.input} />
        </p>
        <p className={styles.inputGroup}>
          <label className={styles.label}>Due Date</label>
          <input className={styles.input} type="date" />
        </p>
      </form>
    </section>
  );
}
export default NewProject;