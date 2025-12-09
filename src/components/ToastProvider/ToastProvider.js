import { createContext, useState } from "react";

export const ToastContext = createContext();
const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState(() => {
    return [
      {
        id: crypto.randomUUID(),
        message: "hi login successful",
        variant: "success",
      },

      {
        id: crypto.randomUUID(),
        message: "something went wrong",
        variant: "error",
      },
    ];
  });

  function createToast(message, variant) {
    const newToastObject = {
      id: crypto.randomUUID(),
      // message: message,
      // variant: variant,
      message,
      variant,
    };
    
    const newToastArr = [...toasts, newToastObject];
    setToasts(newToastArr);
  }

  function deleteToast(id) {
    const filteredToastArr = toasts.filter((toast) => toast.id !== id);
    // console.log(filteredToastArr);
    setToasts(filteredToastArr);
  }
  const value = { toasts, createToast, deleteToast };
  return (
    <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
  );
};
export default ToastProvider;
