import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoginSignUp from "./Components/LoginSignUp";
import Home from "./Components/Home";
import ProtectedRoute from "./Components/ProtectedRoute";
import "./App.css"
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginSignUp />} />

        <Route
          path="/home"
          element={
            <ProtectedRoute>
              <Home />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
