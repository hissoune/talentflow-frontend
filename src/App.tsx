import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { LandingPage } from "./pages/LandingPage";
import { Login } from "./pages/auth/login";
import { Register } from "./pages/auth/register";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;