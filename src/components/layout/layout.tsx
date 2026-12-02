import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";

function Layout() {
  return (
    <div className="app">
      <Sidebar />
      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;