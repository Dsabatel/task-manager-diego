import styles from './NoProjectSelected.module.css';

import noProjectImg from '../assets/no-projects.png';

const NoProjectSelected = ({ handleView }) => {
    return (
        <section className={styles.container}>
            <img src={noProjectImg} alt="Empty project list" className={styles.image} />
            <h2 className={styles.heading}>No Project Selected</h2>
            <p className={styles.description}>Select a project or get started with a new one</p>
            <p className={styles.buttonParagraph}>
                <button onClick={() => handleView('NewProject')} className={styles.createButton}>Create new project</button>
            </p>
        </section>
    );
}
export default NoProjectSelected;