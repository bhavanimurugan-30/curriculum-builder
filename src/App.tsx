
import { Routes, Route, Navigate } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

import Dashboard from "./pages/Dashboard";
import Courses from "./pages/Courses";
import Sidebar from "./components/layout/sidebar";
import CourseBuilder from "./pages/CourseBuilder";
import ConceptLibrary from "./pages/ConceptLibrary";

import { queryClient } from "./queries/queryClient";

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route element={<Sidebar />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/courses" element={<Courses />} />
          <Route
            path="/coursebuilder/:courseId"
            element={<CourseBuilder />}
          />
          <Route path="/conceptlibrary" element={<ConceptLibrary />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>

      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
