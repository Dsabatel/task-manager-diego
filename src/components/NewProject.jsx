import { useRef } from 'react';
import styles from './NewProject.module.css';

const NewProject = ({ handleView , onSave}) => {
  const title = useRef(null);
  const description = useRef(null);
  const date = useRef(null);

  const handleSave = () => {
    onSave({
      title: title.current.value,
      description: description.current.value,
      date: date.current.value
    });
  }

  return (
    <section className={styles.formContainer}>
      <menu className={styles.actionsMenu}>
        <li><button onClick={() => handleView('NoProjectSelected')} className={styles.cancelButton}>Cancel</button></li>
        <li><button onClick={handleSave} className={styles.saveButton}>Save</button></li>
      </menu>
      
      <form>
        <p className={styles.inputGroup}>
          <label className={styles.label}>Title</label>
          <input ref={title} className={styles.input} type="text" />
        </p>
        <p className={styles.inputGroup}>
          <label className={styles.label}>Description</label>
          <textarea ref={description} className={styles.input} />
        </p>
        <p className={styles.inputGroup}>
          <label className={styles.label}>Due Date</label>
          <input ref={date} className={styles.input} type="date" />
        </p>
      </form>
    </section>
  );
}
export default NewProject;