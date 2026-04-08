import { Navigate, Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";

function App() {

  //
  const isAuth = !!localStorage.getItem("token");

  return (
    <Router>
      <Routes>

        {/* LOGIN */}
        <Route
          path="/"
          element={isAuth ? <Navigate to="/dashboard" /> : <Login />}
        />

        {/* REGISTER */}
        <Route
          path="/register"
          element={isAuth ? <Navigate to="/dashboard" /> : <Register />}
        />

        {/* DASHBOARD (PROTECTED) */}
        <Route
          path="/dashboard"
          element={isAuth ? <Dashboard /> : <Navigate to="/" />}
        />

      </Routes>
    </Router>
  );
}

export default App;