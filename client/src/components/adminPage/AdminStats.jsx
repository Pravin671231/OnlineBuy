import {
  FaBox,
  FaWarehouse,
  FaStar,
  FaRupeeSign,
} from "react-icons/fa";

import useOwnProduct from "../../hooks/useOwnProduct";
const AdminStats = () => {
  const { products, loading } = useOwnProduct();

  const totalProducts = products?.length || 0;

  const totalStock = products?.reduce(
    (total, product) => total + Number(product.stock || 0),
    0
  );

  const averageRating =
    totalProducts > 0
      ? (
          products.reduce(
            (total, product) => total + Number(product.rating || 0),
            0
          ) / totalProducts
        ).toFixed(1)
      : "0.0";

  const inventoryValue = products?.reduce(
    (total, product) =>
      total + Number(product.price || 0) * Number(product.stock || 0),
    0
  );

  const stats = [
    {
      title: "Total Products",
      value: totalProducts,
      icon: <FaBox />,
      color: "bg-blue-100 text-blue-600",
    },
    {
      title: "Total Stock",
      value: totalStock,
      icon: <FaWarehouse />,
      color: "bg-purple-100 text-purple-600",
    },
    {
      title: "Average Rating",
      value: averageRating,
      icon: <FaStar />,
      color: "bg-yellow-100 text-yellow-600",
    },
    {
      title: "Inventory Value",
      value: `₹${inventoryValue?.toLocaleString("en-IN") || 0}`,
      icon: <FaRupeeSign />,
      color: "bg-green-100 text-green-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">

      {stats.map((stat, index) => (
        <div
          key={index}
          className="rounded-xl border border-gray-100 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
        >
          <div className="flex items-center justify-between">

            <div>
              <p className="text-sm font-medium text-gray-500">
                {stat.title}
              </p>

              <h3 className="mt-2 text-2xl font-bold text-gray-800">
                {loading ? "..." : stat.value}
              </h3>
            </div>

            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl text-xl ${stat.color}`}
            >
              {stat.icon}
            </div>

          </div>
        </div>
      ))}

    </div>
  );
};

export default AdminStats;