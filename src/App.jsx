import { useState } from 'react';

import styles from './App.module.css';

import Sidebar from './components/Sidebar.jsx';
import NoProjectSelected from './components/NoProjectSelected.jsx';
import NewProject from './components/NewProject.jsx';

function App() {
  const [viewSelected, setViewSelected] = useState('NoProjectSelected');

  const handleView = (view) => {
    setViewSelected(view);
  }

  let componentToRender;

  switch (viewSelected) {
    case 'NoProjectSelected':
      componentToRender = <NoProjectSelected handleView={handleView} />;
      break;
    case 'NewProject':
      componentToRender = <NewProject handleView={handleView} />;
      break;
    case 'ProjectSelected':
      componentToRender = <ProjectSelected handleView={handleView} />;
      break;
    default:
      componentToRender = <NoProjectSelected handleView={handleView} />;
  }

  return (
    <main className={styles.mainLayout}>
      <Sidebar handleView={handleView} />
      {componentToRender}
    </main>
  );
}

export default App;
