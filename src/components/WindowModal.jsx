import { useImperativeHandle, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './WindowModal.module.css';

// En React 19 recibimos la 'ref' directamente desestructurada en las props 💡
const WindowModal = ({ ref }) => {
  const [datosModal, setDatosModal] = useState({
    title: 'An Error Occurred',
    message: '',
    type: 'error'
  });
  
  const dialogRef = useRef(null);

  // Exponemos el método .open() hacia los componentes padres
  useImperativeHandle(ref, () => {
    return {
      open(title, message, type = 'error') {
        setDatosModal({ title, message, type });
        dialogRef.current.showModal(); // Método nativo de HTML para abrir el modal
      }
    };
  });

  const typeClass = datosModal.type === 'error' ? styles.error : styles.success;

  return createPortal(
    <dialog ref={dialogRef} className={`${styles.toast} ${typeClass}`}>
      <h2>{datosModal.title}</h2>
      <p>{datosModal.message}</p>
      
      {/* Usar method="dialog" hace que el botón cierre el modal automáticamente */}
      <form method="dialog">
        <button className={styles.closeButton}>Close</button>
      </form>
    </dialog>,
    document.getElementById('modal-root')
  );
}

export default WindowModal;