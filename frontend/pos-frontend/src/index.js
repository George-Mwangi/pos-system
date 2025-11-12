import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import { ThemeProvider } from "./context/ThemeContext";
import { POSProvider } from "./context/POSContext";
import "./index.css";
import { Toaster } from "react-hot-toast";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <ThemeProvider>
      <POSProvider>
        <App />
        <ToastContainer position="top-right" autoClose={2500} theme="dark" />
        <Toaster
      position="bottom-right"
      toastOptions={{
        style: {
          background: "#2A2A2A",
          color: "#E0E0E0",
          borderRadius: "10px",
        },
        success: {
          iconTheme: {
            primary: "#00C853",
            secondary: "#1E1E1E",
          },
        },
        error: {
          iconTheme: {
            primary: "#E53935",
            secondary: "#1E1E1E",
          },
        },
      }}
    />
      </POSProvider>
    </ThemeProvider>
  </React.StrictMode>
);


// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
// reportWebVitals();
