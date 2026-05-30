import { Link, useNavigate } from "react-router-dom";
import { Shield, Lock, Eye, EyeOff, UserCheck, ShieldCheck } from "lucide-react";
import { useState } from "react";

function AdminLogin() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.email || !formData.password) {
      alert("Please fill all fields");
      return;
    }

    setIsLoading(true);
    
    // Mock login for testing (accepts any credentials)
    setTimeout(() => {
      const mockAdmin = {
        name: "Test Admin",
        email: formData.email,
        role: "Admin",
        organization: "Mock Admin Central"
      };
      localStorage.setItem("adminToken", "mock-token");
      localStorage.setItem("adminProfile", JSON.stringify(mockAdmin));
      alert("Admin Login Successful (Demo Mode)!");
      navigate("/admin-dashboard", { replace: true });
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex font-sans">
      {/* LEFT PANEL */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 text-white flex-col justify-center items-center p-12">
        <ShieldCheck className="w-16 h-16 mb-8 animate-pulse"/>
        <h1 className="text-4xl font-bold mb-4 bg-gradient-to-r from-white to-slate-100 bg-clip-text text-transparent">
          Admin Portal
        </h1>
        <p className="text-indigo-100 text-center max-w-md leading-relaxed">
          Centralized management for food donation platform. 
          Monitor NGOs, donors, and distribution efficiency.
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex w-full lg:w-1/2 justify-center items-center bg-gradient-to-br from-slate-50 to-indigo-50 px-6">
        <div className="w-full max-w-md bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-white/50">
          <div className="flex justify-center mb-8">
            <div className="p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg">
              <Shield className="w-10 h-10 text-white"/>
            </div>
          </div>

          <h2 className="text-3xl font-bold text-center mb-2 bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent">
            Admin Login
          </h2>
          <p className="text-center text-slate-500 mb-8">
            Access the administration dashboard
          </p>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <UserCheck className="w-4 h-4" />
                Admin Email
              </label>
              <div className="relative">
                <UserCheck className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-500"/>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full pl-12 pr-4 border-2 border-slate-200 rounded-2xl py-4 text-lg disabled:bg-slate-50/50 disabled:cursor-not-allowed focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white/50 backdrop-blur-sm"
                  placeholder="admin@foodbank.com"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-2">
                <Lock className="w-4 h-4" />
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-500"/>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full pl-12 pr-12 border-2 border-slate-200 rounded-2xl py-4 text-lg disabled:bg-slate-50/50 disabled:cursor-not-allowed focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all bg-white/50 backdrop-blur-sm"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 disabled:opacity-50 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-5 h-5"/> : <Eye className="w-5 h-5"/>}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 shadow-xl ${
                isLoading
                  ? 'bg-indigo-400 cursor-not-allowed shadow-indigo-200/50'
                  : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white active:shadow-2xl active:scale-[0.98] shadow-indigo-500/25 hover:shadow-indigo-500/40'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Signing in...
                </>
              ) : (
                <>
                  <ShieldCheck className="w-5 h-5" />
                  Access Admin Panel
                </>
              )}
            </button>
          </form>

          <div className="mt-8 pt-6 border-t border-slate-200">
            <div className="text-center space-y-4">
              <Link 
                to="/user-login" 
                className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold text-sm transition-colors"
              >
                ← NGO Login
              </Link>
              <div className="h-px w-full bg-gradient-to-r from-transparent via-slate-300 to-transparent" />
              <Link 
                to="/donor-login" 
                className="inline-flex items-center gap-2 text-indigo-600 hover:text-indigo-700 font-semibold text-sm transition-colors"
              >
                Donor Login →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;