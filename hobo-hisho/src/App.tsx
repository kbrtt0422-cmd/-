import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Dashboard from "./pages/Dashboard";
import Todos from "./pages/Todos";
import Projects from "./pages/Projects";
import Sales from "./pages/Sales";
import Invoices from "./pages/Invoices";
import Notes from "./pages/Notes";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path="todos" element={<Todos />} />
        <Route path="projects" element={<Projects />} />
        <Route path="sales" element={<Sales />} />
        <Route path="invoices" element={<Invoices />} />
        <Route path="notes" element={<Notes />} />
      </Route>
    </Routes>
  );
}
