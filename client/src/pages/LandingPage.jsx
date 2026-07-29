// client/src/pages/LandingPage.jsx
import { useNavigate }Here’s a React landing page for **Carbonis** styled in a modern, portfolio-ready way, inspired by the reference site and your PDF content. The top-right has **Login**, and the primary CTA is **Get report**. Clicking Login routes to `/login`.

---

## 1. `main.jsx` – enable routing

In `client/src/main.jsx`:

```jsx
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
