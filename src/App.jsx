import { useState, useRef } from 'react';

import styles from './App.module.css';

import Sidebar from './components/Sidebar.jsx';
import NoProjectSelected from './components/NoProjectSelected.jsx';
import NewProject from './components/NewProject.jsx';
import WindowModal from './components/WindowModal.jsx';
import ProjectSelected from './components/ProjectSelected.jsx';

function App() {
  const [viewSelected, setViewSelected] = useState('NoProjectSelected');
  const [currentId, setCurrentId] = useState(0);
  const [projectSelected, setProjectSelected] = useState({});
  const [projects, setProjects] = useState([]);

  const modalRef = useRef(null);

  const handleView = (view) => {
    setViewSelected(view);
  }

  const validateProject = ({ title, description, date }) => {
    return title.trim() !== '' && description.trim() !== '' && date.trim() !== '';
  }

  const addProject = (project) => {
    const nextId = currentId;
    setProjects((projects) => [...projects, { ...project, id: nextId, tasks: [] }]);
    setProjectSelected(nextId);
    setCurrentId((cId) => cId + 1);
    handleView('ProjectSelected');
  }

  const handleAddProject = (project) => {
    if (!validateProject(project)) {
      modalRef.current.open(
        'An error occurred...',
        'All fields must be completed.',
        'error'
      );
      return;
    }
    addProject(project);
  }

  const handleDeleteProject = (projectId) => {
    setProjects((prevProjects) => prevProjects.filter(project => project.id !== projectId));
    handleView('NoProjectSelected');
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
      componentToRender = <ProjectSelected projectSelected={projectSelected} projects={projects} handleDeleteProject={handleDeleteProject} />;
      break;
    default:
      componentToRender = <NoProjectSelected handleView={handleView} />;
  }

  return (
    <>
      <WindowModal ref={modalRef} />
      <main className={styles.mainLayout}>
        <Sidebar handleView={handleView}
          projectSelected={projectSelected}
          projects={projects}
          onSelectProject={(projectId) => {
            setProjectSelected(projectId);
            handleView('ProjectSelected');
          }}
        />
        {componentToRender}
      </main>
    </>
  );
}

export default App;
