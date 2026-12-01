import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useSelector } from "react-redux";

const ProfilePage = () => {
  const navigate = useNavigate();

  const authState = useSelector((state) => state.auth);

  console.log("AUTH STATE:", authState);

  // const { loading, error, data,  } = authState;
  const { profile, loading, error, data } = useAuth();

  // Get Profile API

  useEffect(() => {
    profile().catch((err) => {
      console.log("Profile error:", err);
    });
  }, []);

  console.log("Profile component data:", data);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-semibold">Loading Profile...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-red-500">{error}</p>

        <button
          onClick={() => navigate("/login")}
          className="bg-blue-600 text-white px-5 py-2 rounded-lg"
        >
          Go to Login
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-lg p-8">
        {/* Profile Header */}
        <div className="text-center mb-8">
          <div className="w-24 h-24 rounded-full bg-blue-100 flex items-center justify-center mx-auto mb-4">
            <span className="text-4xl font-bold text-blue-600">
              {data?.name?.charAt(0)?.toUpperCase()}
            </span>
          </div>

          <h2 className="text-2xl font-bold text-gray-800">My Profile</h2>

          <p className="text-gray-500">Welcome to your account</p>
        </div>

        {/* User Details */}
        <div className="space-y-5">
          <div className="border-b pb-3">
            <p className="text-sm text-gray-500">User Name</p>

            <p className="font-semibold text-gray-800">{data?.name}</p>
          </div>

          <div className="border-b pb-3">
            <p className="text-sm text-gray-500">Email Address</p>

            <p className="font-semibold text-gray-800">{data?.email}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
