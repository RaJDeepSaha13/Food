import { Link, useNavigate } from "react-router-dom";
import { 
  Users2, 
  Building, 
  Mail, 
  Phone, 
  Lock, 
  FileText, 
  Award, 
  Banknote, 
  MapPin, 
  Calendar, 
  Upload,
  Eye,
  EyeOff,
  CheckCircle,
  AlertCircle,
  Shield,
  UserCheck
} from "lucide-react";
import { useState } from "react";

function NgoRegister() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    // Organization Details
    ngoName: "",
    registrationType: "society", // society, trust, section8
    registrationNumber: "",
    ngoDarpanId: "",
    panNumber: "",
    gstNumber: "",
    yearEstablished: "",
    beneficiariesServed: "",
    foodHandlingExperience: "",
    
    // Contact Details
    authorizedPersonName: "",
    designation: "",
    phone: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    
    // Account
    password: "",
    confirmPassword: "",
    
    // Documents
    societyTrustCert: null,
    panCert: null,
    aadharCert: null,
    itrReport: null,
    bankCheque: null,
    fssaiLicense: null,
    ngoDarpanCert: null,
    
    // Board Members (max 3)
    boardMembers: [
      { name: "", designation: "", idProof: null },
      { name: "", designation: "", idProof: null },
      { name: "", designation: "", idProof: null }
    ],
    
    // Food Safety
    foodSafetyConfirmed: false
  });
  
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [activeBoardMember, setActiveBoardMember] = useState(0);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({ 
      ...formData, 
      [name]: type === "checkbox" ? checked : value 
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: "" });
    }
  };

  const handleBoardMemberChange = (index, field, value) => {
    const updatedMembers = formData.boardMembers.map((member, i) =>
      i === index ? { ...member, [field]: value } : member
    );
    setFormData({ ...formData, boardMembers: updatedMembers });
  };

  const handleBoardMemberFileChange = (index, field, file) => {
    const updatedMembers = formData.boardMembers.map((member, i) =>
      i === index ? { ...member, [field]: file } : member
    );
    setFormData({ ...formData, boardMembers: updatedMembers });
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData({ ...formData, [name]: files[0] });
  };

  const getFileName = (file) => file ? file.name : "No file selected";

  const validate = () => {
    let tempErrors = {};
    
    // Basic validation
    if (!formData.ngoName.trim()) tempErrors.ngoName = "NGO Name is required";
    if (!formData.registrationNumber.trim()) tempErrors.registrationNumber = "Registration Number required";
    if (!formData.ngoDarpanId.trim()) tempErrors.ngoDarpanId = "NGO Darpan ID required (Mandatory)";
    if (!formData.panNumber.trim()) tempErrors.panNumber = "PAN Number required";
    if (!formData.authorizedPersonName.trim()) tempErrors.authorizedPersonName = "Authorized person name required";
    if (!formData.phone.trim() || formData.phone.length < 10) tempErrors.phone = "Valid phone required";
    if (!formData.email.trim() || !/\S+@\S+\.\S+/.test(formData.email)) tempErrors.email = "Valid email required";
    if (!formData.password || formData.password.length < 8) tempErrors.password = "Password must be 8+ characters";
    if (formData.password !== formData.confirmPassword) tempErrors.confirmPassword = "Passwords don't match";
    if (!formData.foodSafetyConfirmed) tempErrors.foodSafetyConfirmed = "Food safety confirmation required";

    // Document validation
    if (!formData.societyTrustCert) tempErrors.societyTrustCert = "Society/Trust Certificate required";
    if (!formData.panCert) tempErrors.panCert = "PAN Certificate required";
    if (!formData.aadharCert) tempErrors.aadharCert = "Authorized person Aadhaar required";
    if (!formData.itrReport) tempErrors.itrReport = "ITR/Audit Report required";
    if (!formData.bankCheque) tempErrors.bankCheque = "Cancelled cheque required";
    if (!formData.ngoDarpanCert) tempErrors.ngoDarpanCert = "NGO Darpan Certificate required";

    // Board members validation (at least 2)
    const validBoardMembers = formData.boardMembers.filter(m => m.name && m.designation);
    if (validBoardMembers.length < 2) {
      tempErrors.boardMembers = "At least 2 board members required";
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
            name: formData.ngoName,
            email: formData.email,
            password: formData.password,
            role: "NGO",
            organization: formData.ngoName,
            phone: formData.phone,
            address: formData.address + ", " + formData.city + ", " + formData.state
          })
        });

        const data = await response.json();

        if (response.ok) {
          alert("NGO Registration Submitted! You can now login.");
          navigate("/login");
        } else {
          alert(data.error || "Registration failed");
        }
      } catch (error) {
        console.error("NGO Registration error:", error);
        alert("Server error. Is the backend running?");
      } finally {
        setIsSubmitting(false);
      }
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* Navbar */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex-shrink-0 flex items-center gap-2">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Users2 className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-blue-800">
                Eco<span className="text-blue-600">Share</span> NGO
              </span>
            </div>
            <Link to="/" className="text-slate-600 hover:text-blue-600 font-medium">← Back to Home</Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <div className="pt-32 pb-12 bg-white border-b border-slate-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 text-blue-700 text-sm font-semibold mb-6">
            <Shield className="w-4 h-4" />
            Verified NGO Registration
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            Register Your <span className="text-blue-600">NGO</span>
          </h1>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto leading-relaxed">
            Complete verification helps us ensure food reaches genuine organizations. 
            <strong>Approval within 48 hours.</strong>
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
          <div className="p-8 lg:p-12">
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Organization Details */}
              <div className="grid md:grid-cols-2 gap-8">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">NGO Name *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Users2 className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="text"
                      name="ngoName"
                      value={formData.ngoName}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-3 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
                        errors.ngoName ? "border-red-300 bg-red-50" : "border-slate-200"
                      }`}
                      placeholder="Feeding Hands Foundation"
                    />
                  </div>
                  {errors.ngoName && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.ngoName}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Registration Type *</label>
                  <select
                    name="registrationType"
                    value={formData.registrationType}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="society">Society Registration</option>
                    <option value="trust">Public Trust</option>
                    <option value="section8">Section 8 Company</option>
                  </select>
                </div>
              </div>

              {/* Critical IDs */}
              <div className="grid md:grid-cols-3 gap-6 p-6 bg-blue-50 rounded-2xl border-2 border-blue-100">
                <div>
                  <label className="block text-sm font-semibold text-blue-800 mb-2 flex items-center gap-1">
                    <Award className="w-4 h-4" /> NGO Darpan ID *
                  </label>
                  <input
                    type="text"
                    name="ngoDarpanId"
                    value={formData.ngoDarpanId}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all ${
                      errors.ngoDarpanId ? "border-red-400 bg-red-50" : "border-blue-200"
                    }`}
                    placeholder="e.g., IND2023000012345"
                  />
                  {errors.ngoDarpanId && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.ngoDarpanId}</p>}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-blue-800 mb-2 flex items-center gap-1">
                    <FileText className="w-4 h-4" /> Registration No. *
                  </label>
                  <input
                    type="text"
                    name="registrationNumber"
                    value={formData.registrationNumber}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all ${
                      errors.registrationNumber ? "border-red-400 bg-red-50" : "border-blue-200"
                    }`}
                    placeholder="e.g., S/123/2020"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-blue-800 mb-2 flex items-center gap-1">
                    <Banknote className="w-4 h-4" /> PAN Number *
                  </label>
                  <input
                    type="text"
                    name="panNumber"
                    value={formData.panNumber}
                    onChange={handleChange}
                    maxLength={10}
                    className={`w-full px-4 py-3 border-2 rounded-xl focus:ring-2 focus:ring-blue-500 transition-all uppercase ${
                      errors.panNumber ? "border-red-400 bg-red-50" : "border-blue-200"
                    }`}
                    placeholder="AAACL1234B"
                  />
                </div>
              </div>

              {/* Contact Details */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Authorized Person *</label>
                  <input
                    type="text"
                    name="authorizedPersonName"
                    value={formData.authorizedPersonName}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 ${
                      errors.authorizedPersonName ? "border-red-300 bg-red-50" : ""
                    }`}
                    placeholder="John Doe (Secretary)"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Designation *</label>
                  <input
                    type="text"
                    name="designation"
                    value={formData.designation}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                    placeholder="Secretary / Director"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Phone *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Phone className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-3 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 ${
                        errors.phone ? "border-red-300 bg-red-50" : "border-slate-200"
                      }`}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Email *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-3 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 ${
                        errors.email ? "border-red-300 bg-red-50" : "border-slate-200"
                      }`}
                      placeholder="contact@ngo.org"
                    />
                  </div>
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Full Address *</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <MapPin className="h-5 w-5 text-slate-400" />
                  </div>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    rows={3}
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 resize-vertical"
                    placeholder="123, MG Road, Near Charity Hospital..."
                  />
                </div>
                <div className="grid md:grid-cols-3 gap-4 mt-3">
                  <input name="city" placeholder="City" className="px-4 py-3 border border-slate-200 rounded-xl" />
                  <input name="state" placeholder="State" className="px-4 py-3 border border-slate-200 rounded-xl" />
                  <input name="pincode" placeholder="PIN Code" maxLength={6} className="px-4 py-3 border border-slate-200 rounded-xl" />
                </div>
              </div>

              {/* Operations Info */}
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2 flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> Year Established
                  </label>
                  <input
                    type="number"
                    name="yearEstablished"
                    value={formData.yearEstablished}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                    placeholder="2020"
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Annual Beneficiaries Served</label>
                  <input
                    type="number"
                    name="beneficiariesServed"
                    value={formData.beneficiariesServed}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2                     focus:ring-2 focus:ring-blue-500"
                    placeholder="5000"
                  />
                </div>
              </div>

              {/* Password */}
              <div className="grid md:grid-cols-2 gap-6 pt-6 border-t border-slate-100">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Password *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-10 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 ${
                        errors.password ? "border-red-300 bg-red-50" : "border-slate-200"
                      }`}
                      placeholder="Minimum 8 characters"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showPassword ? <EyeOff className="h-5 w-5 text-slate-400" /> : <Eye className="h-5 w-5 text-slate-400" />}
                    </button>
                  </div>
                  {errors.password && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.password}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Confirm Password *</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-400" />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className={`block w-full pl-10 pr-10 py-3 border rounded-xl focus:ring-2 focus:ring-blue-500 ${
                        errors.confirmPassword ? "border-red-300 bg-red-50" : "border-slate-200"
                      }`}
                      placeholder="Confirm your password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    >
                      {showConfirmPassword ? <EyeOff className="h-5 w-5 text-slate-400" /> : <Eye className="h-5 w-5 text-slate-400" />}
                    </button>
                  </div>
                  {errors.confirmPassword && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.confirmPassword}</p>}
                </div>
              </div>

              {/* Document Uploads - Critical Section */}
              <div className="pt-8 border-t border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-3">
                  <FileText className="w-8 h-8 text-blue-600" />
                  Mandatory Documents (All Required)
                </h3>
                
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">Society/Trust Certificate *</label>
                    <div className={`border-2 p-4 rounded-2xl transition-all ${
                      errors.societyTrustCert ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-blue-300"
                    }`}>
                      <input
                        type="file"
                        name="societyTrustCert"
                        onChange={handleFileChange}
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      />
                      {formData.societyTrustCert && (
                        <p className="mt-2 text-sm text-green-600 truncate font-medium">{getFileName(formData.societyTrustCert)}</p>
                      )}
                    </div>
                    {errors.societyTrustCert && <p className="mt-1 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.societyTrustCert}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">PAN Card Certificate *</label>
                    <div className={`border-2 p-4 rounded-2xl transition-all ${
                      errors.panCert ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-blue-300"
                    }`}>
                      <input
                        type="file"
                        name="panCert"
                        onChange={handleFileChange}
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      />
                      {formData.panCert && <p className="mt-2 text-sm text-green-600 truncate font-medium">{getFileName(formData.panCert)}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">NGO Darpan Certificate *</label>
                    <div className={`border-2 p-4 rounded-2xl transition-all ${
                      errors.ngoDarpanCert ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-blue-300"
                    }`}>
                      <input
                        type="file"
                        name="ngoDarpanCert"
                        onChange={handleFileChange}
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      />
                      {formData.ngoDarpanCert && <p className="mt-2 text-sm text-green-600 truncate font-medium">{getFileName(formData.ngoDarpanCert)}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">Authorized Person Aadhaar *</label>
                    <div className={`border-2 p-4 rounded-2xl transition-all ${
                      errors.aadharCert ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-blue-300"
                    }`}>
                      <input
                        type="file"
                        name="aadharCert"
                        onChange={handleFileChange}
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      />
                      {formData.aadharCert && <p className="mt-2 text-sm text-green-600 truncate font-medium">{getFileName(formData.aadharCert)}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">Latest ITR/Audit Report *</label>
                    <div className={`border-2 p-4 rounded-2xl transition-all ${
                      errors.itrReport ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-blue-300"
                    }`}>
                      <input
                        type="file"
                        name="itrReport"
                        onChange={handleFileChange}
                        accept=".pdf"
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      />
                      {formData.itrReport && <p className="mt-2 text-sm text-green-600 truncate font-medium">{getFileName(formData.itrReport)}</p>}
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-3">Cancelled Cheque *</label>
                    <div className={`border-2 p-4 rounded-2xl transition-all ${
                      errors.bankCheque ? "border-red-400 bg-red-50" : "border-slate-200 hover:border-blue-300"
                    }`}>
                      <input
                        type="file"
                        name="bankCheque"
                        onChange={handleFileChange}
                        accept=".jpg,.jpeg,.png"
                        className="block w-full text-sm text-slate-500 file:mr-4 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                      />
                      {formData.bankCheque && <p className="mt-2 text-sm text-green-600 truncate font-medium">{getFileName(formData.bankCheque)}</p>}
                    </div>
                  </div>
                </div>
              </div>

              {/* Board Members */}
              <div className="pt-8 border-t border-slate-100">
                <h3 className="text-2xl font-bold text-slate-900 mb-6">Board Members (Min 2 Required)</h3>
                <div className="space-y-4">
                  {formData.boardMembers.map((member, index) => (
                    <div key={index} className={`p-6 border rounded-2xl ${index === activeBoardMember ? 'border-blue-300 bg-blue-50' : 'border-slate-200'}`}>
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                          index === activeBoardMember ? 'bg-blue-600 text-white' : 'bg-slate-200'
                        }`}>
                          {index + 1}
                        </div>
                        <h4 className="font-semibold text-slate-900">Member {index + 1}</h4>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4">
                        <input
                          placeholder="Full Name"
                          value={member.name}
                          onChange={(e) => handleBoardMemberChange(index, 'name', e.target.value)}
                          className="px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                        />
                        <input
                          placeholder="Designation"
                          value={member.designation}
                          onChange={(e) => handleBoardMemberChange(index, 'designation', e.target.value)}
                          className="px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500"
                        />
                        <div className="border-2 p-2 rounded-xl">
                          <input
                            type="file"
                            onChange={(e) => handleBoardMemberFileChange(index, 'idProof', e.target.files[0])}
                            accept=".jpg,.jpeg,.png"
                            className="hidden"
                            id={`board-member-${index}`}
                          />
                          <label htmlFor={`board-member-${index}`} className="cursor-pointer block text-xs text-blue-600 hover:text-blue-700 font-medium">
                            {member.idProof ? '✅ ID Uploaded' : '📎 Add ID Proof'}
                          </label>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                {errors.boardMembers && <p className="mt-2 text-sm text-red-600 flex items-center gap-1"><AlertCircle className="w-3 h-3"/> {errors.boardMembers}</p>}
              </div>

              {/* Food Safety Confirmation */}
              <div className="pt-6 border-t border-slate-100">
                <label className="flex items-start gap-4 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl border-2 border-blue-100 hover:border-blue-200 transition-all cursor-pointer group">
                  <input 
                    type="checkbox" 
                    name="foodSafetyConfirmed"
                    checked={formData.foodSafetyConfirmed}
                    onChange={handleChange}
                    className="mt-1 h-6 w-6 text-blue-600 focus:ring-blue-500 border-2 border-blue-200 rounded-xl"
                    required 
                  />
                  <div>
                    <p className="text-lg font-semibold text-slate-900 mb-1 flex items-center gap-2">
                      <UserCheck className="w-5 h-5" />
                      I confirm all information is accurate and food will be handled safely
                    </p>
                    <p className="text-sm text-slate-600">
                      False information will lead to permanent ban. Legal action may be taken.
                    </p>
                  </div>
                </label>
                {errors.foodSafetyConfirmed && (
                  <p className="mt-2 text-sm text-red-600 flex items-center gap-1 pl-1">
                    <AlertCircle className="w-3 h-3"/> {errors.foodSafetyConfirmed}
                  </p>
                )}
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-blue-700 transition-all shadow-xl hover:shadow-blue-200 disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-3"
              >
                {isSubmitting ? (
                  <>
                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Submitting for Verification...
                  </>
                ) : (
                  <>
                    Submit NGO Registration <CheckCircle className="w-6 h-6" />
                  </>
                )}
              </button>

              <div className="text-center pt-6 border-t border-slate-200">
                <p className="text-sm text-slate-600">
                  Already registered?{" "}
                  <Link to="/login" className="text-blue-600 font-semibold hover:text-blue-700">Log in</Link>
                </p>
                <p className="text-xs text-slate-500 mt-2">
                  <strong>Verification Process:</strong> Auto-check → Admin Review (24-48 hrs) → Trial Period (30 days)
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-8 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            © {new Date().getFullYear()} EcoShare. All rights reserved.
          </p>
          <p className="text-xs text-slate-400 mt-2">
            Verified NGOs only. Building trust in food donation.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default NgoRegister;