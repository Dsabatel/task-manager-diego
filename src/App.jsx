import { useState } from 'react';

import styles from './App.module.css';

import Sidebar from './components/Sidebar.jsx';
import NoProjectSelected from './components/NoProjectSelected.jsx';

function App() {
  

  return (
    <main className={styles.mainLayout}>
      <Sidebar />
      <NoProjectSelected />
    </main>
  );
}

export default App;
