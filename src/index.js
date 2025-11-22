import ReactDOM from "react-dom/client";
import App from "./App";
import { TaskProvider } from "./TaskContext";
import "./styles.css";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <TaskProvider>
    <App />
  </TaskProvider>
);
