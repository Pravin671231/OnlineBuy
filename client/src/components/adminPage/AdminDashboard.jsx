import AdminStats from "./AdminStats";
import ProductTable from "./ProductTable";



const AdminDashboard = () => {
  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard Overview
        </h1>
        <p className="mt-1 text-sm text-gray-500">
          Welcome back! Here's what's happening with your store.
        </p>
      </div>

      <AdminStats />

      <ProductTable />


    </div>
  );
};

export default AdminDashboard;
