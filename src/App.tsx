import { BrowserRouter, NavLink, Routes, Route } from "react-router-dom";
import "./App.css";

function Dashboard() {
  return <h1>Welcome to Course Curriculum Builder</h1>;
}

function Courses() {
  return <h1>Courses</h1>;
}

function ConceptLibrary() {
  return <h1>Concept Library</h1>;
}

function Login() {
  return <h1>Login</h1>;
}

function App() {
  return (
    <BrowserRouter>
      <div className="app">
        <aside className="sidebar">
          <h2>Curriculum Builder</h2>

          <nav>
            <NavLink to="/" end>Dashboard</NavLink>
            <NavLink to="/courses">Courses</NavLink>
            <NavLink to="/concept-library">Concept Library</NavLink>
            <NavLink to="/login">Login</NavLink>
          </nav>
        </aside>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/concept-library" element={<ConceptLibrary />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;