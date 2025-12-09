import Toast from "../Toast";
import styles from "./ToastShelf.module.css";
import { ToastContext } from "../ToastProvider/ToastProvider";
import { useContext } from "react";
function ToastShelf() {
  const { toasts } = useContext(ToastContext);
  return (
    <ol className={styles.wrapper}>
      {toasts.map((toast) => {
        return (
          <li key={toast.id} className={styles.toastWrapper}>
            <Toast id={toast.id} variant={toast.variant}>
              {toast.message}
            </Toast>
          </li>
        );
      })}
    </ol>
  );
}

export default ToastShelf;

//  <li className={styles.toastWrapper}>
//         <Toast variant="notice">Example notice toast</Toast>
//       </li>
//       <li className={styles.toastWrapper}>
//         <Toast variant="error">Example error toast</Toast>
//       </li>
