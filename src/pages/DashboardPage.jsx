import { useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useState, useEffect } from "react";
import { User, LogOut, AlertCircle } from "lucide-react";

const DashboardPage = () => {
  const navigate = useNavigate();
  const { user, isLoading, error, logout, fetchProfile, token } = useAuth();
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  useEffect(() => {
    if (!user) {
      fetchProfile();
    }
  }, [token, user]);

  const handleLogout = async () => {
    setIsLoggingOut(true);
    await logout();
    navigate("/login");
  };

  console.log(user);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl -z-10"></div>

      {/* Navbar */}
      <nav className="border-b border-slate-700/50 backdrop-blur-xl bg-slate-800/50">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold text-white">Dashboard</h1>
          </div>
          <button
            onClick={handleLogout}
            disabled={isLoggingOut}
            className="flex items-center gap-2 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoggingOut ? (
              <>
                <div className="w-4 h-4 border-2 border-red-300/30 border-t-red-300 rounded-full animate-spin"></div>
                Logging out...
              </>
            ) : (
              <>
                <LogOut className="w-4 h-4" />
                Logout
              </>
            )}
          </button>
        </div>
      </nav>

      {/* Content */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        {isLoading && !token ? (
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="w-12 h-12 border-4 border-slate-600 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-slate-400">Loading profile...</p>
            </div>
          </div>
        ) : error ? (
          <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-6 text-center">
            <AlertCircle className="w-12 h-12 text-red-400 mx-auto mb-3" />
            <p className="text-red-300 font-semibold mb-2">
              Failed to load profile
            </p>
            <p className="text-red-300/80 text-sm">{error}</p>
            <button
              onClick={() => navigate("/login")}
              className="mt-4 px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-colors"
            >
              Return to Login
            </button>
          </div>
        ) : user ? (
          <div className="space-y-6 animate-in fade-in duration-500">
            {/* Welcome Card */}
            <div className="bg-gradient-to-r from-blue-500/10 to-indigo-500/10 border border-blue-400/20 rounded-2xl p-8">
              <h2 className="text-4xl font-bold text-white mb-2">
                Welcome,{" "}
                <span className="bg-gradient-to-r from-blue-400 to-indigo-400 bg-clip-text text-transparent">
                  {user.user?.username}
                </span>
              </h2>
              <p className="text-slate-400">
                You're now signed into your account
              </p>
            </div>

            {/* Profile Info Cards */}
            <div className="grid md:grid-cols-2 gap-6">
              {/* Username Card */}
              <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6">
                <p className="text-slate-400 text-sm mb-2">Username</p>
                <p className="text-2xl font-bold text-white font-mono">
                  {user.user?.username}
                </p>
              </div>

              {/* Login Timestamp Card */}
              <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6">
                <p className="text-slate-400 text-sm mb-2">Last Login</p>
                <p className="text-2xl font-bold text-white">
                  {user.loginTimestamp
                    ? new Date(user.loginTimestamp).toLocaleString()
                    : "Just now"}
                </p>
              </div>
            </div>

            {/* User Details */}
            {user.user?.email && (
              <div className="bg-slate-800/50 backdrop-blur-xl border border-slate-700/50 rounded-xl p-6">
                <p className="text-slate-400 text-sm mb-2">Email</p>
                <p className="text-lg text-white">{user.user?.email}</p>
              </div>
            )}

            {/* Logout Button */}
            <div className="pt-4">
              <button
                onClick={handleLogout}
                disabled={isLoggingOut}
                className="w-full px-6 py-3 bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-semibold rounded-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                {isLoggingOut ? "Logging out..." : "Logout"}
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default DashboardPage;
