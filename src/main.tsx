import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./app/App";
import { FeedbackProvider } from "./shared/feedback/FeedbackProvider";
import "./styles.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <FeedbackProvider>
      <App />
    </FeedbackProvider>
  </React.StrictMode>
);
