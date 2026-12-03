import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/layout/layout";
import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import "./App.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
         <Route path="/courses" element={<Courses />} />
          <Route path="/course-builder" element={<h1>Course Builder</h1>} />
          <Route path="/concept-library" element={<h1>Concept Library</h1>} />
          <Route path="/login" element={<h1>Login</h1>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;