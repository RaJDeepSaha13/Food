import { Link, useNavigate } from "react-router-dom"; // Add useNavigate
import { Mail, Lock, Eye, EyeOff, Users, Leaf } from "lucide-react";
import { useState } from "react";

function UserLogin(){
  const navigate = useNavigate(); // Add this hook
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });
  const [isLoading, setIsLoading] = useState(false); // Add loading state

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
      const mockUser = {
        name: "Test NGO",
        email: formData.email,
        role: "NGO",
        organization: "Mock Charity Organization"
      };
      localStorage.setItem("userToken", "mock-token");
      localStorage.setItem("userProfile", JSON.stringify(mockUser));
      alert("Login Successful (Demo Mode)!");
      navigate("/user-dashboard", { replace: true });
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex font-sans">
      {/* LEFT PANEL */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-green-600 to-emerald-500 text-white flex-col justify-center items-center p-12">
        <Leaf className="w-12 h-12 mb-6"/>
        <h1 className="text-4xl font-bold mb-4">
          Welcome NGO Partner
        </h1>
        <p className="text-green-100 text-center max-w-md">
          Find available food near you and distribute it to people who need it.
        </p>
      </div>

      {/* RIGHT PANEL */}
      <div className="flex w-full lg:w-1/2 justify-center items-center bg-slate-50 px-6">
        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-100">
          <div className="flex justify-center mb-4">
            <Users className="w-8 h-8 text-green-600"/>
          </div>

          <h2 className="text-2xl font-bold text-center mb-6">
            User / NGO Login
          </h2>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium mb-1">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-5 h-5 text-slate-400"/>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full pl-10 border border-slate-300 rounded-lg py-2 disabled:bg-slate-50 disabled:cursor-not-allowed focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                  placeholder="Enter your email"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-5 h-5 text-slate-400"/>
                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  disabled={isLoading}
                  className="w-full pl-10 pr-10 border border-slate-300 rounded-lg py-2 disabled:bg-slate-50 disabled:cursor-not-allowed focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all"
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  disabled={isLoading}
                  className="absolute right-3 top-2 text-slate-400 hover:text-slate-600 disabled:opacity-50"
                >
                  {showPassword ? <EyeOff className="w-5 h-5"/> : <Eye className="w-5 h-5"/>}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className={`w-full py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                isLoading
                  ? 'bg-green-400 cursor-not-allowed'
                  : 'bg-green-600 hover:bg-green-700 text-white active:bg-green-800'
              }`}
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  Signing in...
                </>
              ) : (
                'Login'
              )}
            </button>

            <p className="text-center text-sm">
              Login as donor?{" "}
              <Link to="/donor-login" className="text-green-600 font-semibold hover:underline">
                Click here
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}

export default UserLogin;