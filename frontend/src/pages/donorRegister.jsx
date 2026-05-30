import { Link, useNavigate } from "react-router-dom";
import { 
  User, 
  Mail, 
  Phone, 
  Lock, 
  Building2, 
  Utensils, 
  Cake, 
  Store, 
  Home,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  FileText,
  Upload
} from "lucide-react";
import { useState } from "react";

function DonorRegister() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    donorType: "individual",
    password: "",
    confirmPassword: "",
    // verification fields
    fssaiNumber: "",
    cateringLicenseNumber: "",
    hotelRegistration: "",
    weddingContact: "",
    businessLicense: null,
    cateringProof: null,
    hotelProof: null,
    idProof: null,
    // confirmation checkbox
    foodSafetyConfirmed: false
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === "checkbox" ? checked : value 
    });
    // Clear error when user types
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });
  };

  const validate = () => {
    let tempErrors = {};
    
    if (!formData.name.trim()) tempErrors.name = "Name is required";
    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = "Email is invalid";
    }
    if (!formData.phone.trim()) {
      tempErrors.phone = "Phone is required";
    } else if (formData.phone.length < 10) {
      tempErrors.phone = "Phone number is too short";
    }
    if (!formData.password) {
      tempErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters";
    }
    if (formData.password !== formData.confirmPassword) {
      tempErrors.confirmPassword = "Passwords do not match";
    }
    if (!formData.foodSafetyConfirmed) {
      tempErrors.foodSafetyConfirmed = "You must confirm food safety";
    }

    // Donor type specific validation
    if (formData.donorType === "restaurant") {
      if (!formData.fssaiNumber.trim()) {
        tempErrors.fssaiNumber = "FSSAI License Number is required";
      }
      if (!formData.businessLicense) {
        tempErrors.businessLicense = "Business license is required";
      }
    } else if (formData.donorType === "hotel") {
      if (!formData.hotelRegistration.trim()) {
        tempErrors.hotelRegistration = "Hotel Registration Number is required";
      }
      if (!formData.hotelProof) {
        tempErrors.hotelProof = "Hotel proof document is required";
      }
    } else if (formData.donorType === "catering") {
      if (!formData.cateringLicenseNumber.trim()) {
        tempErrors.cateringLicenseNumber = "Catering License Number is required";
      }
      if (!formData.cateringProof) {
        tempErrors.cateringProof = "Catering proof document is required";
      }
    } else if (formData.donorType === "wedding") {
      if (!formData.weddingContact.trim()) {
        tempErrors.weddingContact = "Organizer Contact Number is required";
      }
      if (!formData.idProof) {
        tempErrors.idProof = "ID proof is required";
      }
    } else if (formData.donorType === "individual") {
      if (!formData.idProof) {
        tempErrors.idProof = "ID proof is required";
      }
    }

    return tempErrors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      try {
        const response = await fetch("http://localhost:5000/api/auth/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...formData,
            role: "Donor"
          })
        });

        const data = await response.json();

        if (response.ok) {
          alert("Registration Successful! You can now login.");
          navigate("/login");
        } else {
          alert(data.error || "Registration failed");
        }
      } catch (error) {
        console.error("Registration error:", error);
        alert("Server error. Is the backend running?");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setErrors(validationErrors);
    }
  };

  const getFileName = (file) => {
    return file ? file.name : "No file selected";
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="bg-green-600 p-2 rounded-lg">
                <Utensils className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-green-800">
                Eco<span className="text-green-600">Share</span>
              </span>
            </div>
            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-slate-600 hover:text-green-600 font-medium transition">Home</Link>
              <Link to="/how-it-works" className="text-slate-600 hover:text-green-600 font-medium transition">How it Works</Link>
              <Link to="/login" className="text-slate-600 font-medium hover:text-green-600">Log In</Link>
              <Link 
                to="/donor-register" 
                className="bg-green-600 text-white px-5 py-2 rounded-full font-medium hover:bg-green-700 transition shadow-md"
              >
                Get Started
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* --- HERO SECTION --- */}
      <div className="pt-32 pb-12 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-2">
            Join as a <span className="text-green-600">Donor</span>
          </h1>
          <p className="text-slate-600">
            Help us reduce food waste by registering your business or organization.
          </p>
        </div>
      </div>

      {/* --- REGISTRATION FORM --- */}
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
          
          <div className="p-8">
            <h2 className="text-2xl font-bold text-slate-800 mb-6">Create Your Account</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              
              {/* Donor Type Selection */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  I am a...
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {[
                    { type: "hotel", icon: Building2, label: "Hotel" },
                    { type: "restaurant", icon: Utensils, label: "Restaurant" },
                    { type: "catering", icon: Store, label: "Catering" },
                    { type: "wedding", icon: Cake, label: "Wedding" },
                    { type: "individual", icon: Home, label: "Individual" }
                  ].map(({ type, icon: Icon, label }) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setFormData({ ...formData, donorType: type })}
                      className={`flex flex-col items-center justify-center p-3 rounded-lg border-2 transition ${
                        formData.donorType === type 
                          ? "border-green-600 bg-green-50 text-green-700" 
                          : "border-slate-200 hover:border-green-300 text-slate-600"
                      }`}
                    >
                      <Icon className="w-6 h-6 mb-1" />
                      <span className="text-xs font-medium">{label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Personal Information */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <User className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition ${
                        errors.name ? "border-red-300 bg-red-50" : "border-slate-300"
                      }`}
                      placeholder="John Doe"
                    />
                  </div>
                  {errors.name && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition ${
                        errors.email ? "border-red-300 bg-red-50" : "border-slate-300"
                      }`}
                      placeholder="john@example.com"
                    />
                  </div>
                  {errors.email && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.email}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Phone Number</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-3 py-2.5 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition ${
                        errors.phone ? "border-red-300 bg-red-50" : "border-slate-300"
                      }`}
                      placeholder="+1 234 567 8900"
                    />
                  </div>
                  {errors.phone && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.phone}</p>}
                </div>
              </div>

              {/* Donor Type Specific Verification Fields */}
              {formData.donorType === "restaurant" && (
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h3 className="text-lg font-semibold text-slate-700 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Restaurant Verification
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">FSSAI License Number</label>
                    <input
                      type="text"
                      name="fssaiNumber"
                      value={formData.fssaiNumber}
                      onChange={handleChange}
                      className={`block w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition ${
                        errors.fssaiNumber ? "border-red-300 bg-red-50" : "border-slate-300"
                      }`}
                      placeholder="Enter FSSAI License Number"
                    />
                    {errors.fssaiNumber && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.fssaiNumber}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Business License</label>
                    <div className={`border rounded-lg p-3 focus-within:ring-2 focus-within:ring-green-500 transition ${
                      errors.businessLicense ? "border-red-300 bg-red-50" : "border-slate-300"
                    }`}>
                      <input
                        type="file"
                        name="businessLicense"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      {formData.businessLicense && (
                        <p className="mt-1 text-sm text-green-600 truncate">{getFileName(formData.businessLicense)}</p>
                      )}
                    </div>
                    {errors.businessLicense && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.businessLicense}</p>}
                  </div>
                </div>
              )}

              {formData.donorType === "hotel" && (
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h3 className="text-lg font-semibold text-slate-700 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Hotel Verification
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hotel Registration Number</label>
                    <input
                      type="text"
                      name="hotelRegistration"
                      value={formData.hotelRegistration}
                      onChange={handleChange}
                      className={`block w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition ${
                        errors.hotelRegistration ? "border-red-300 bg-red-50" : "border-slate-300"
                      }`}
                      placeholder="Enter Hotel Registration Number"
                    />
                    {errors.hotelRegistration && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.hotelRegistration}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Hotel Proof Document</label>
                    <div className={`border rounded-lg p-3 focus-within:ring-2 focus-within:ring-green-500 transition ${
                      errors.hotelProof ? "border-red-300 bg-red-50" : "border-slate-300"
                    }`}>
                      <input
                        type="file"
                        name="hotelProof"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      {formData.hotelProof && (
                        <p className="mt-1 text-sm text-green-600 truncate">{getFileName(formData.hotelProof)}</p>
                      )}
                    </div>
                    {errors.hotelProof && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.hotelProof}</p>}
                  </div>
                </div>
              )}

              {formData.donorType === "catering" && (
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h3 className="text-lg font-semibold text-slate-700 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Catering Verification
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Catering License Number</label>
                    <input
                      type="text"
                      name="cateringLicenseNumber"
                      value={formData.cateringLicenseNumber}
                      onChange={handleChange}
                      className={`block w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition ${
                        errors.cateringLicenseNumber ? "border-red-300 bg-red-50" : "border-slate-300"
                      }`}
                      placeholder="Enter Catering License Number"
                    />
                    {errors.cateringLicenseNumber && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.cateringLicenseNumber}</p>}
                  </div>
                  <div>
                                        <label className="block text-sm font-medium text-slate-700 mb-1">Catering Proof Document</label>
                    <div className={`border rounded-lg p-3 focus-within:ring-2 focus-within:ring-green-500 transition ${
                      errors.cateringProof ? "border-red-300 bg-red-50" : "border-slate-300"
                    }`}>
                      <input
                        type="file"
                        name="cateringProof"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      {formData.cateringProof && (
                        <p className="mt-1 text-sm text-green-600 truncate">{getFileName(formData.cateringProof)}</p>
                      )}
                    </div>
                    {errors.cateringProof && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.cateringProof}</p>}
                  </div>
                </div>
              )}

              {formData.donorType === "wedding" && (
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h3 className="text-lg font-semibold text-slate-700 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Wedding Organizer Verification
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Organizer Contact Number</label>
                    <input
                      type="tel"
                      name="weddingContact"
                      value={formData.weddingContact}
                      onChange={handleChange}
                      className={`block w-full border rounded-lg p-3 focus:ring-2 focus:ring-green-500 focus:border-green-500 transition ${
                        errors.weddingContact ? "border-red-300 bg-red-50" : "border-slate-300"
                      }`}
                      placeholder="+1 234 567 8900"
                    />
                    {errors.weddingContact && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.weddingContact}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">ID Proof</label>
                    <div className={`border rounded-lg p-3 focus-within:ring-2 focus-within:ring-green-500 transition ${
                      errors.idProof ? "border-red-300 bg-red-50" : "border-slate-300"
                    }`}>
                      <input
                        type="file"
                        name="idProof"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      {formData.idProof && (
                        <p className="mt-1 text-sm text-green-600 truncate">{getFileName(formData.idProof)}</p>
                      )}
                    </div>
                    {errors.idProof && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.idProof}</p>}
                  </div>
                </div>
              )}

              {formData.donorType === "individual" && (
                <div className="space-y-4 pt-4 border-t border-slate-100">
                  <h3 className="text-lg font-semibold text-slate-700 flex items-center gap-2">
                    <FileText className="w-5 h-5" />
                    Identity Verification
                  </h3>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">ID Proof</label>
                    <div className={`border rounded-lg p-3 focus-within:ring-2 focus-within:ring-green-500 transition ${
                      errors.idProof ? "border-red-300 bg-red-50" : "border-slate-300"
                    }`}>
                      <input
                        type="file"
                        name="idProof"
                        onChange={handleFileChange}
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                        accept=".pdf,.jpg,.jpeg,.png"
                      />
                      {formData.idProof && (
                        <p className="mt-1 text-sm text-green-600 truncate">{getFileName(formData.idProof)}</p>
                      )}
                    </div>
                    {errors.idProof && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.idProof}</p>}
                  </div>
                </div>
              )}

              {/* Account Security */}
              <div className="space-y-4 pt-4 border-t border-slate-100">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-10 py-2.5 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition ${
                        errors.password ? "border-red-300 bg-red-50" : "border-slate-300"
                      }`}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.password && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.password}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Confirm Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-10 py-2.5 border rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition ${
                        errors.confirmPassword ? "border-red-300 bg-red-50" : "border-slate-300"
                      }`}
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600"
                    >
                      {showConfirmPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.confirmPassword}</p>}
                </div>
              </div>

              {/* Food Safety Confirmation */}
              <div className="pt-4 border-t border-slate-100">
                <label className="flex items-start gap-3 p-3 border border-slate-200 rounded-lg hover:border-slate-300 transition cursor-pointer group">
                  <input 
                    type="checkbox" 
                    name="foodSafetyConfirmed"
                    checked={formData.foodSafetyConfirmed}
                    onChange={handleChange}
                    className="mt-1 h-5 w-5 text-green-600 focus:ring-green-500 border-slate-300 rounded"
                    required 
                  />
                  <div>
                    <p className="text-sm font-medium text-slate-700">
                      I confirm the food donated will be safe and hygienic for consumption.
                    </p>
                    <p className="text-xs text-slate-500 mt-1">
                      This is a legal requirement for all food donations.
                    </p>
                  </div>
                </label>
                {errors.foodSafetyConfirmed && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1">
                    <AlertCircle className="w-3 h-3"/> {errors.foodSafetyConfirmed}
                  </p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition shadow-lg hover:shadow-green-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Creating Account...
                  </>
                ) : (
                  <>
                    Create Account <CheckCircle className="w-5 h-5" />
                  </>
                )}
              </button>

              {/* Login Link */}
              <div className="text-center text-sm text-slate-600">
                Already have an account?{" "}
                <Link to="/login" className="text-green-600 font-semibold hover:text-green-700 transition">
                  Log in
                </Link>
              </div>

            </form>
          </div>

        </div>
      </div>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-900 text-slate-300 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} EcoShare. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Helping reduce food waste and feed communities.
          </p>
        </div>
      </footer>

    </div>
  );
}

export default DonorRegister;