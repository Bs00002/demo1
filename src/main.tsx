
import { createRoot } from "react-dom/client";
import Router from "./app/Router.tsx";
import "./styles/index.css";

createRoot(document.getElementById("root")!).render(<Router />);
