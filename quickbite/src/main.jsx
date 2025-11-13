// ✅ src/main.jsx

import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

// ✅ Auth Provider MUST wrap App
import { AuthProvider } from "./context/AuthContext";

// ✅ Global Styles
import "./styles/reset.css";
import "./styles/global.css";
import "./styles/components.css";
import "./styles/theme.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);
