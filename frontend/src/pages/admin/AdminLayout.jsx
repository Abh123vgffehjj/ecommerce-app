import { Outlet } from 'react-router-dom';
import AdminSidebar from '../../components/AdminSidebar';

const AdminLayout = () => (
  <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <h1 className="mb-6 font-display text-2xl font-bold text-slate-800 dark:text-white">Admin Dashboard</h1>
    <div className="flex flex-col gap-6 md:flex-row">
      <AdminSidebar />
      <div className="flex-1 overflow-hidden">
        <Outlet />
      </div>
    </div>
  </div>
);

export default AdminLayout;
