import { Link, useNavigate } from "react-router-dom";
import { Mail, Lock, Eye, EyeOff, Utensils, Leaf } from "lucide-react";
import { useState } from "react";

function DonorLogin() {

  const navigate = useNavigate()

  const [showPassword,setShowPassword] = useState(false)

  const [formData,setFormData] = useState({
    email:"",
    password:""
  })

  const handleChange = (e)=>{
    setFormData({...formData,[e.target.name]:e.target.value})
  }

  const [isLoading, setIsLoading] = useState(false);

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
        name: "Test Donor",
        email: formData.email,
        role: "Donor",
        organization: "Mock Restaurant"
      };
      localStorage.setItem("userToken", "mock-token");
      localStorage.setItem("userProfile", JSON.stringify(mockUser));
      alert("Login Successful (Demo Mode)!");
      navigate("/donor-dashboard", { replace: true });
      setIsLoading(false);
    }, 1000);
  };

  return(

    <div className="min-h-screen flex font-sans">

      {/* LEFT PANEL */}

      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-green-600 to-emerald-500 text-white flex-col justify-center items-center p-12">

        <Leaf className="w-12 h-12 mb-6"/>

        <h1 className="text-4xl font-bold mb-4">
          Welcome Back Donor
        </h1>

        <p className="text-green-100 text-center max-w-md">
          Share surplus food and help reduce waste while feeding communities.
        </p>

      </div>

      {/* RIGHT PANEL */}

      <div className="flex w-full lg:w-1/2 justify-center items-center bg-slate-50 px-6">

        <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-xl border border-slate-100">

          <div className="flex justify-center mb-4">
            <Utensils className="w-8 h-8 text-green-600"/>
          </div>

          <h2 className="text-2xl font-bold text-center mb-6">
            Donor Login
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
                  className="w-full pl-10 border border-slate-300 rounded-lg py-2"
                  placeholder="example@email.com"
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
                  type={showPassword ? "text":"password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full pl-10 pr-10 border border-slate-300 rounded-lg py-2"
                />

                <button
                  type="button"
                  onClick={()=>setShowPassword(!showPassword)}
                  className="absolute right-3 top-2 text-slate-400"
                >
                  {showPassword ? <EyeOff/> : <Eye/>}
                </button>

              </div>

            </div>

            <button
              type="submit"
              className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
            >
              Login
            </button>

            <p className="text-center text-sm">
              Login as user?{" "}
              <Link to="/user-login" className="text-green-600 font-semibold">
                Click here
              </Link>
            </p>

          </form>

        </div>

      </div>

    </div>

  )

}

export default DonorLogin