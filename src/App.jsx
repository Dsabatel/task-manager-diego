import { useState, useRef } from 'react';

import styles from './App.module.css';

import Sidebar from './components/Sidebar.jsx';
import NoProjectSelected from './components/NoProjectSelected.jsx';
import NewProject from './components/NewProject.jsx';
import WindowModal from './components/WindowModal.jsx';

function App() {
  const [viewSelected, setViewSelected] = useState('NoProjectSelected');
  const [projects, setProjects] = useState([]);
  const [datosModal, setDatosModal] = useState({
    title: '',
    messaje: '',
    type: ''
  });

  const modalRef = useRef(null);



  const handleView = (view) => {
    setViewSelected(view);
  }

  const validateProject = ({ title, description, date }) => {
    return title.trim() !== '' || description.trim() !== '' || date.trim() !== '';
  }

  const handleAddProject = (project) => {
    if (!validateProject(project)) {
      modalRef.current.open();
    }

  }

  let componentToRender;

  switch (viewSelected) {
    case 'NoProjectSelected':
      componentToRender = <NoProjectSelected handleView={handleView} />;
      break;
    case 'NewProject':
      componentToRender = <NewProject handleView={handleView} onSave={handleAddProject} />;
      break;
    case 'ProjectSelected':
      componentToRender = <ProjectSelected handleView={handleView} />;
      break;
    default:
      componentToRender = <NoProjectSelected handleView={handleView} />;
  }

  return (
    <>
    <WindowModal ref={modalRef} 
    title={datosModal.title}
    message={datosModal.mensaje}
    type={datosModal.type}
    ></WindowModal>
      <main className={styles.mainLayout}>
        <Sidebar handleView={handleView} />
        {componentToRender}
      </main>
    </>
  );
}

export default App;
