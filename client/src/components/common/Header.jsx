
import { useEffect, useState, useRef } from "react";
// Font Awesome 6
import {
  FaCartShopping,
  FaHeart,
  FaRightFromBracket,
  FaXmark,
} from "react-icons/fa6";

// Font Awesome 5
import {
  FaRegUserCircle,
  FaSignInAlt,
  FaExclamationTriangle,
  FaTimes,
} from "react-icons/fa";

// Material Design
import { MdDashboardCustomize } from "react-icons/md";
import { Link, useNavigate } from "react-router-dom";

import { useCart } from "../../hooks/cartHook";
import { useFavorites } from "../../hooks/useFavorites";
import { useAuth } from "../../hooks/useAuth";

const Header = () => {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [logoutModal, setLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  const { cartItems = [] } = useCart();
  const { countItems: totalFavorites } = useFavorites();

  const { data, profile, logout } = useAuth();

  // Fetch profile
  useEffect(() => {
    profile().catch((err) => {
      console.log("Profile error:", err);
    });
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target)
      ) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Get user
  const user = data?.user || data;

  // Check login status
  const isLoggedIn = Boolean(user?._id || user?.id || user?.email);

  // User initials
  const initials = user?.name
    ? user.name.slice(0, 2).toUpperCase()
    : null;

  // Admin check
  const isSuperAdmin = user?.role === "admin";

  // Cart quantity
  const totalItems = cartItems.reduce(
    (total, item) => total + Number(item.quantity || 0),
    0
  );

  // Open logout confirmation
  const openLogoutModal = () => {
    setDropdownOpen(false);
    setLogoutModal(true);
  };

  // Confirm logout
  const handleLogout = async () => {
    try {
      setLoggingOut(true);

      await logout();

      setLogoutModal(false);
      setDropdownOpen(false);

      navigate("/login", { replace: true });
    } catch (error) {
      console.log("Logout error:", error);
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 bg-secondary font-semibold text-white shadow-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">

          {/* Logo */}
          <Link to="/" className="shrink-0 text-2xl font-extrabold">
            Online<span className="text-accent">Buy</span>
          </Link>

          {/* Navigation */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">

            {/* Cart */}
            <Link
              to="/cart"
              className="flex items-center gap-2 transition hover:text-accent"
            >
              <div className="relative">
                <FaCartShopping className="text-xl sm:text-2xl" />

                {totalItems > 0 && (
                  <span className="absolute -right-2.5 -top-2.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-[10px] text-white ring-2 ring-secondary">
                    {totalItems > 10 ? "10+" : totalItems}
                  </span>
                )}
              </div>

              <span className="hidden text-sm sm:block">
                Cart
              </span>
            </Link>

            {/* Wishlist */}
            <Link
              to="/favorite"
              className="flex items-center gap-2 transition hover:text-accent"
            >
              <div className="relative">
                <FaHeart className="text-xl sm:text-2xl" />

                {totalFavorites > 0 && (
                  <span className="absolute -right-2.5 -top-2.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-red-500 px-1 text-[10px] text-white ring-2 ring-secondary">
                    {totalFavorites > 10 ? "10+" : totalFavorites}
                  </span>
                )}
              </div>

              <span className="hidden text-sm sm:block">
                Favorites
              </span>
            </Link>

            {/* Admin Dashboard */}
            {isLoggedIn && isSuperAdmin && (
              <Link
                to="/admin"
                className="flex items-center gap-2 transition hover:text-accent"
              >
                <MdDashboardCustomize className="text-xl sm:text-2xl" />

                <span className="hidden text-sm sm:block">
                  Dashboard
                </span>
              </Link>
            )}

            {/* Divider */}
            <div className="hidden h-8 w-px bg-white/20 sm:block" />

            {/* Account Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex items-center gap-2 transition hover:text-accent"
                aria-label="Account menu"
                aria-expanded={dropdownOpen}
              >
                {isLoggedIn && initials ? (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent text-sm font-bold text-white">
                    {initials}
                  </div>
                ) : (
                  <FaRegUserCircle className="text-xl sm:text-2xl" />
                )}
              </button>

              {/* Dropdown */}
              {dropdownOpen && (
                <div className="absolute right-0 top-full mt-3 w-48 overflow-hidden rounded-lg bg-white py-2 text-gray-800 shadow-xl">

                  {isLoggedIn ? (
                    <>
                      {/* Profile */}
                      <Link
                        to="/profile"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm transition hover:bg-gray-100 hover:text-orange-500"
                      >
                        <FaRegUserCircle className="text-lg" />
                        My Profile
                      </Link>

                      {/* Logout */}
                      <button
                        type="button"
                        onClick={openLogoutModal}
                        className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm text-red-600 transition hover:bg-red-50"
                      >
                        <FaRightFromBracket className="text-lg" />
                        Logout
                      </button>
                    </>
                  ) : (
                    /* Login */
                    <Link
                      to="/login"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 text-sm transition hover:bg-gray-100 hover:text-orange-500"
                    >
                      <FaSignInAlt className="text-lg" />
                      Login
                    </Link>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Logout Confirmation Modal */}
      {logoutModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4 backdrop-blur-sm">

          <div className="w-full max-w-md rounded-2xl bg-white p-6 text-gray-800 shadow-2xl">

            {/* Modal Header */}
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-bold">
                Confirm Logout
              </h2>

              <button
                type="button"
                onClick={() => setLogoutModal(false)}
                disabled={loggingOut}
                className="text-gray-500 transition hover:text-gray-800"
                aria-label="Close modal"
              >
                <FaTimes size={20} />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex flex-col items-center py-5 text-center">

              <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-600">
                <FaExclamationTriangle size={28} />
              </div>

              <h3 className="mb-2 text-lg font-semibold">
                Are you sure?
              </h3>

              <p className="text-sm text-gray-500">
                Do you really want to logout from your account?
                You will need to login again to access your account.
              </p>
            </div>

            {/* Modal Actions */}
            <div className="mt-4 flex justify-end gap-3">

              <button
                type="button"
                onClick={() => setLogoutModal(false)}
                disabled={loggingOut}
                className="rounded-lg border border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loggingOut ? "Logging out..." : "Yes, Logout"}
              </button>

            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;
