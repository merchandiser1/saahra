import "./admin.css";
import AdminShell from "./AdminShell";

export default function AdminLayout({ children }) {
  return (
    <div className="adm">
      <AdminShell>{children}</AdminShell>
    </div>
  );
}