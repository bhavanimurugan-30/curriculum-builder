
import { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Sidebar from "./components/layout/sidebar";
import CourseBuilder from "./pages/CourseBuilder";
import ConceptLibrary from "./pages/ConceptLibrary";

import { useAppDispatch } from "./store/hooks";
import { loadInitialData } from "./store/coursethunk";

function App() {
  const dispatch = useAppDispatch();

  useEffect(() => {
    dispatch(loadInitialData());
  }, [dispatch]);

  return (
    <Routes>
      <Route element={<Sidebar />}>
        <Route path="/" element={<Dashboard />} />

        <Route path="/courses" element={<Courses />} />

        <Route
          path="/coursebuilder"
          element={<CourseBuilder />}
        />

        <Route
          path="/conceptlibrary"
          element={<ConceptLibrary />}
        />

        <Route
          path="*"
          element={<Navigate to="/" replace />}
        />
      </Route>
    </Routes>
  );
}

export default App;
