import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from  "./pages/Dashboard";
import Landing from "./pages/Landing";
import Login from "./pages/Login"; 
import Register from "./pages/Register";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/Dashboard" element={<Dashboard />}/>
        <Route path="*" element={<h1>404 - Page Not Found</h1>} />
      </Routes>
    </BrowserRouter>
  );
}
export default App;
