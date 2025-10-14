import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { ReactNode } from "react";
import Login from "./components/Login.tsx";
import Inicio from "./components/Inicio.tsx";

function PrivateRoute({ children }: { children: ReactNode }): ReactNode {
  // Verificamos el token en localStorage
  const token = localStorage.getItem("token");
  console.log("Token en PrivateRoute (raw):", token);
  const expected = "eyJhbGciOiJIUzUxMiJ9.eyJzdWIiOiJhZG1pbiIsImlhdCI6MTc2MDQ0MDcxMSwiZXhwIjoxNzYwNTI3MTExfQ.A1iZf0GW0_2Rt3A9fjR6oVIYZMwMeJZvF-n3uEpIb_0pyY2jO6l5XM-oxbCfxO6vHoZhgQ-dotcIdZcL6gVJZw";
  // Remove possible surrounding quotes and whitespace that may have been stored
  const normalized = token ? token.replace(/^"|"$/g, "").trim() : "";
  console.log("Token en PrivateRoute (normalized):", normalized);
  if (normalized !== expected) {
    return <Navigate to="/" replace />;
  }else
    return <>{children}</>;
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login/>} />
        <Route
          path="/inicio"
          element={
            <PrivateRoute>
              <Inicio />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
