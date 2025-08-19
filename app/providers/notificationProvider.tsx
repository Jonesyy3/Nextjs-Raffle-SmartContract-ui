"use client";

import { ReactNode, createContext, useContext } from "react";
import { Toaster, toast } from "react-hot-toast";

type NotificationContextType = {
  notifyTx: (
    txPromise: Promise<any>,
    messages?: {
      loading?: string;
      success?: string;
      error?: string;
    }
  ) => void;
};

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined
);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const notifyTx = async (
    txPromise: Promise<any>,
    messages?: {
      loading?: string;
      success?: string;
      error?: string;
    }
  ) => {
    toast.promise(txPromise, {
      loading: messages?.loading || "Processing transaction...",
      success: messages?.success || "Transaction confirmed!",
      error: messages?.error || "Transaction failed!",
    });
  };

  return (
    <NotificationContext.Provider value={{ notifyTx }}>
      {children}
      <Toaster position="bottom-right" />
    </NotificationContext.Provider>
  );
}

export const useNotifications = () => {
  const context = useContext(NotificationContext);
  if (!context)
    throw new Error(
      "useNotifications must be used within NotificationProvider"
    );
  return context;
};
