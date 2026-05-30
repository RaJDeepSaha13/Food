import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Leaf, LayoutDashboard, PlusCircle, History, LogOut, MapPin, Edit3, Trash2, Camera, ImageIcon, X, Sparkles, Loader2, CheckCircle } from "lucide-react";
import HelpBot from "../components/HelpBot";
import { analyzeFoodImage } from "../services/geminiService";

function DonorDashboard() {
  const navigate = useNavigate();

  // ─── capture donor's geolocation on mount ───────────────────────────────
  const [donorLocation, setDonorLocation] = useState(null); // { lat, lng }
  const [previewImage, setPreviewImage] = useState(null);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setDonorLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
        () => setDonorLocation(null),
        { timeout: 8000 }
      );
    }
  }, []);

  // ─── initialise donations from localStorage ─────────────────────────────
  const [donations, setDonations] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("foodDonations") || "[]");
    } catch {
      return [];
    }
  });
  const API = "http://localhost:5000/api/donations";

  // ─── poll MongoDB for status updates every 3s ───────────────────────────
  useEffect(() => {
    const syncFromDB = async () => {
      try {
        const res = await fetch(API);
        const data = await res.json();
        if (data.donations) {
          setDonations(prev => {
            return prev.map(d => {
              // Match by dbId if we have it, otherwise fallback to name/location for initial link
              const dbMatch = data.donations.find(db => 
                (d.dbId && db._id === d.dbId) || 
                (db.foodName === d.foodName && db.location === d.location && db.createdAt === d.createdAt)
              );
              
              if (dbMatch) {
                return { 
                  ...d, 
                  status: dbMatch.status, 
                  dbId: dbMatch._id,
                  // Sync other fields if needed
                };
              }
              return d;
            });
          });
        }
      } catch (err) {
        console.error("Sync error:", err);
      }
    };
    syncFromDB();
    const interval = setInterval(syncFromDB, 3000);
    return () => clearInterval(interval);
  }, []);

  const [showModal, setShowModal] = useState(false);
  const [activePage, setActivePage] = useState("dashboard");
  const [filterType, setFilterType] = useState("All");
  const [formData, setFormData] = useState({
    foodName: "",
    quantity: "",
    foodType: "Veg",
    preparedTime: "",
    expiryTime: "",
    location: "",
    notes: "",
    image: ""
  });
  const [editingId, setEditingId] = useState(null);

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [aiResult, setAiResult] = useState(null);

  const handleAiScan = async () => {
    if (!formData.image) {
      alert("Please upload an image first!");
      return;
    }
    setIsAnalyzing(true);
    try {
      const result = await analyzeFoodImage(formData.image);
      setAiResult(result);
      setFormData(prev => ({
        ...prev,
        foodName: result.foodName || prev.foodName,
        quantity: result.quantity || prev.quantity,
        foodType: result.foodType || prev.foodType
      }));
    } catch (err) {
      console.error("AI Scan failed:", err);
      alert("AI Scan failed. Please check your API key.");
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be smaller than 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      setFormData({ ...formData, image: reader.result });
    };
    reader.readAsDataURL(file);
  };

  // FIXED: Single handleSubmit function with proper location handling
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Show warning if location is not available
    if (!donorLocation) {
      alert("Please wait - your location is being detected. If this persists, please enable location access.");
      return;
    }

    if (editingId) {
      const updated = donations.map((d) =>
        d.id === editingId
          ? { ...d, ...formData }
          : d
      );
      setDonations(updated);
      localStorage.setItem("foodDonations", JSON.stringify(updated));
    } else {
      const newDonation = {
        id: Date.now(),
        donor: formData.foodName,
        food: formData.foodName,
        quantity: parseInt(formData.quantity) || formData.quantity,
        foodType: formData.foodType,
        prepared: formData.preparedTime,
        expiry: formData.expiryTime,
        location: formData.location,
        fullAddress: formData.location,
        phone: "",
        notes: formData.notes,
        image: formData.image,
        lat: donorLocation.lat,
        lng: donorLocation.lng,
        status: "Requested",
        createdAt: new Date().toLocaleString(),
        foodName: formData.foodName,
        preparedTime: formData.preparedTime,
        expiryTime: formData.expiryTime
      };

      // Save to MongoDB via backend API
      try {
        const response = await fetch(API, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            foodName: formData.foodName,
            quantity: formData.quantity,
            foodType: formData.foodType,
            preparedTime: formData.preparedTime,
            expiryTime: formData.expiryTime,
            location: formData.location,
            fullAddress: formData.location,
            notes: formData.notes,
            image: formData.image,
            lat: donorLocation.lat,
            lng: donorLocation.lng,
            donor: formData.foodName,
            status: "Pending"
          })
        });
        const result = await response.json();
        newDonation.dbId = result.donation?._id;
      } catch (err) {
        console.error("Failed to save to MongoDB:", err);
      }

      const updated = [newDonation, ...donations];
      setDonations(updated);
      localStorage.setItem("foodDonations", JSON.stringify(updated));
    }

    setFormData({
      foodName: "",
      quantity: "",
      foodType: "Veg",
      preparedTime: "",
      expiryTime: "",
      location: "",
      notes: "",
      image: ""
    });
    setEditingId(null);
    setShowModal(false);
  };

  const handleLocationClick = (location) => {
    const encodedLocation = encodeURIComponent(location);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encodedLocation}`,
      "_blank"
    );
  };

  const handleView = (item) => {
    alert(`Viewing donation: ${item.foodName}`);
  };

  const handleEdit = (item) => {
    setFormData({
      foodName: item.foodName,
      quantity: item.quantity,
      foodType: item.foodType,
      preparedTime: item.preparedTime,
      expiryTime: item.expiryTime,
      location: item.location,
      notes: item.notes || ""
    });
    setEditingId(item.id);
    setShowModal(true);
  };

  const handleDelete = (item) => {
    if (window.confirm("Delete this donation?")) {
      const updated = donations.filter((d) => d.id !== item.id);
      setDonations(updated);
      localStorage.setItem("foodDonations", JSON.stringify(updated));
    }
  };

  const filteredDonations =
    filterType === "All"
      ? donations
      : donations.filter((d) => d.foodType === filterType);

  return (
    <div className="min-h-screen bg-slate-50 flex">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r border-slate-100 hidden md:flex flex-col">
        <div className="flex items-center gap-2 p-6 border-b border-slate-100">
          <div className="bg-green-600 p-2 rounded-lg">
            <Leaf className="text-white w-5 h-5" />
          </div>
          <span className="font-bold text-lg text-green-800">
            Eco<span className="text-green-600">Share</span>
          </span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <button
            onClick={() => setActivePage("dashboard")}
            className="flex items-center gap-3 w-full p-3 rounded-xl bg-green-50 text-green-700 font-semibold"
          >
            <LayoutDashboard size={18} />
            Dashboard
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-slate-100"
          >
            <PlusCircle size={18} />
            Add Donation
          </button>
          <button
            onClick={() => setActivePage("history")}
            className="flex items-center gap-3 w-full p-3 rounded-xl hover:bg-slate-100"
          >
            <History size={18} />
            Donation History
          </button>
        </nav>
        <div className="p-4 border-t border-slate-100">
          <button
            onClick={() => navigate("/donor-login")}
            className="flex items-center gap-3 text-red-500 hover:bg-red-50 p-2 rounded-xl transition-all group"
          >
            <LogOut className="w-4 h-4 group-hover:-rotate-180 transition-transform" />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN */}
      <main className="flex-1 p-6 md:p-10">
        {/* DASHBOARD */}
        {activePage === "dashboard" && (
          <>
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900">
                Donor Dashboard
              </h1>
              <button
                onClick={() => setShowModal(true)}
                className="flex items-center gap-2 bg-green-600 text-white px-5 py-2.5 rounded-xl font-semibold hover:bg-green-700"
              >
                <PlusCircle size={18} />
                New Donation
              </button>
            </div>
            {/* Location status indicator */}
            {!donorLocation && (
              <div className="mb-4 bg-yellow-50 border border-yellow-200 rounded-xl p-3 text-sm text-yellow-700">
                ⚠️ Detecting your location... Please wait a moment before posting donations.
              </div>
            )}
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
              <div className="p-6 border-b border-slate-100">
                <h2 className="text-lg font-semibold text-slate-800">
                  Recent Donations
                </h2>
              </div>
              <table className="w-full">
                <thead className="bg-slate-50 text-slate-600 text-sm">
                  <tr>
                    <th className="px-6 py-3 text-left">Image</th>
                    <th className="px-6 py-3 text-left">Food</th>
                    <th className="px-6 py-3 text-left">Type</th>
                    <th className="px-6 py-3 text-left">Qty</th>
                    <th className="px-6 py-3 text-left">Prepared</th>
                    <th className="px-6 py-3 text-left">Expiry</th>
                    <th className="px-6 py-3 text-left">Location</th>
                    <th className="px-6 py-3 text-left">Status</th>
                    <th className="px-6 py-3 text-left">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {donations.map((item) => (
                    <tr key={item.id} className="border-t border-slate-100">
                      <td className="px-6 py-4">
                        {item.image ? (
                          <img src={item.image} alt={item.foodName} className="w-12 h-12 rounded-lg object-cover border border-slate-200 cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setPreviewImage(item.image)} />
                        ) : (
                          <div className="w-12 h-12 rounded-lg bg-slate-100 flex items-center justify-center">
                            <ImageIcon size={18} className="text-slate-400" />
                          </div>
                        )}
                      </td>
                      <td className="px-6 py-4">{item.foodName}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`px-3 py-1 rounded-full text-xs font-semibold
                          ${item.foodType === "Veg" ? "bg-green-100 text-green-700" : ""}
                          ${item.foodType === "Non-Veg" ? "bg-red-100 text-red-700" : ""}
                          ${item.foodType === "Packed" ? "bg-blue-100 text-blue-700" : ""}
                          `}
                        >
                          {item.foodType}
                        </span>
                      </td>
                      <td className="px-6 py-4">{item.quantity}</td>
                      <td className="px-6 py-4">{item.preparedTime}</td>
                      <td className="px-6 py-4">{item.expiryTime}</td>
                      <td className="px-6 py-4">
                        <button
                          onClick={() => handleLocationClick(item.location)}
                          className="flex items-center gap-1 text-xs font-semibold bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-2 py-1 rounded-full"
                        >
                          <MapPin size={12} />
                          {item.location}
                        </button>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          item.status === "Accepted" ? "bg-green-100 text-green-700" :
                          item.status === "Delivered" ? "bg-blue-100 text-blue-700" :
                          item.status === "Picked Up" ? "bg-purple-100 text-purple-700" :
                          "bg-yellow-100 text-yellow-700"
                        }`}>
                          {item.status || "Pending"}
                        </span>
                      </td>
                      <td className="px-6 py-4 flex gap-2">
                        <button
                          onClick={() => handleEdit(item)}
                          className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(item)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                        >
                          <Trash2 size={16} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* HISTORY */}
        {activePage === "history" && (
          <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-lg font-semibold text-slate-800">
                Donation History
              </h2>
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="border border-slate-300 rounded-lg px-3 py-2 text-sm"
              >
                <option value="All">All</option>
                <option value="Veg">Veg</option>
                <option value="Non-Veg">Non-Veg</option>
                <option value="Packed">Packed</option>
              </select>
            </div>
            <table className="w-full">
              <thead className="bg-slate-50 text-slate-600 text-sm">
                <tr>
                  <th className="px-6 py-3 text-left">Food</th>
                  <th className="px-6 py-3 text-left">Type</th>
                  <th className="px-6 py-3 text-left">Qty</th>
                  <th className="px-6 py-3 text-left">Prepared</th>
                  <th className="px-6 py-3 text-left">Expiry</th>
                  <th className="px-6 py-3 text-left">Location</th>
                  <th className="px-6 py-3 text-left">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredDonations.map((item) => (
                  <tr key={item.id} className="border-t border-slate-100">
                    <td className="px-6 py-4">{item.foodName}</td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-xs font-semibold
                        ${item.foodType === "Veg" ? "bg-green-100 text-green-700" : ""}
                        ${item.foodType === "Non-Veg" ? "bg-red-100 text-red-700" : ""}
                        ${item.foodType === "Packed" ? "bg-blue-100 text-blue-700" : ""}
                        `}
                      >
                        {item.foodType}
                      </span>
                    </td>
                    <td className="px-6 py-4">{item.quantity}</td>
                    <td className="px-6 py-4">{item.preparedTime}</td>
                    <td className="px-6 py-4">{item.expiryTime}</td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleLocationClick(item.location)}
                        className="flex items-center gap-1 text-xs font-semibold bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-2 py-1 rounded-full"
                      >
                        <MapPin size={12} />
                        {item.location}
                      </button>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        item.status === "Accepted" ? "bg-green-100 text-green-700" :
                        item.status === "Delivered" ? "bg-blue-100 text-blue-700" :
                        item.status === "Picked Up" ? "bg-purple-100 text-purple-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {item.status || "Pending"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-2xl w-full max-w-lg">
            <h2 className="text-xl font-bold mb-6">
              Add Food Donation
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1">Food Name</label>
                <input name="foodName" value={formData.foodName} onChange={handleChange} className="w-full border p-3 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Quantity (plates)</label>
                <input name="quantity" value={formData.quantity} onChange={handleChange} className="w-full border p-3 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Food Type</label>
                <select name="foodType" value={formData.foodType} onChange={handleChange} className="w-full border p-3 rounded-lg">
                  <option>Veg</option>
                  <option>Non-Veg</option>
                  <option>Packed</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">Prepared Time</label>
                  <input type="time" name="preparedTime" value={formData.preparedTime} onChange={handleChange} className="w-full border p-3 rounded-lg" required />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Expiry Time</label>
                  <input type="time" name="expiryTime" value={formData.expiryTime} onChange={handleChange} className="w-full border p-3 rounded-lg" required />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Pickup Location</label>
                <input name="location" value={formData.location} onChange={handleChange} className="w-full border p-3 rounded-lg" required />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Additional Notes</label>
                <textarea name="notes" value={formData.notes} onChange={handleChange} className="w-full border p-3 rounded-lg" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Food Image</label>
                <div className="flex items-center gap-3 mt-2">
                  {formData.image ? (
                    <div className="relative">
                      <img src={formData.image} alt="Food preview" className="w-20 h-20 rounded-lg object-cover border border-slate-200" />
                      <button
                        type="button"
                        onClick={() => { setFormData({ ...formData, image: "" }); setAiResult(null); }}
                        className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 shadow-sm"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center gap-2 w-32 h-24 border-2 border-dashed border-slate-200 rounded-xl cursor-pointer hover:border-green-400 hover:bg-green-50 transition-all text-xs text-slate-500">
                      <Camera size={20} />
                      Upload Photo
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
                    </label>
                  )}

                  {formData.image && (
                    <button
                      type="button"
                      onClick={handleAiScan}
                      disabled={isAnalyzing}
                      className={`flex items-center gap-2 px-4 py-3 rounded-xl font-bold text-sm transition-all ${
                        aiResult 
                        ? "bg-green-100 text-green-700 border border-green-200" 
                        : "bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg"
                      }`}
                    >
                      {isAnalyzing ? (
                        <>
                          <Loader2 size={16} className="animate-spin" />
                          Analyzing...
                        </>
                      ) : aiResult ? (
                        <>
                          <CheckCircle size={16} />
                          AI Scanned
                        </>
                      ) : (
                        <>
                          <Sparkles size={16} />
                          Scan with AI
                        </>
                      )}
                    </button>
                  )}
                </div>

                {aiResult && (
                  <div className="mt-3 p-3 bg-indigo-50 border border-indigo-100 rounded-xl flex items-center justify-between">
                    <div>
                      <p className="text-xs font-bold text-indigo-600 uppercase tracking-wider mb-1">AI Freshness Report</p>
                      <p className="text-sm text-indigo-900 font-medium">{aiResult.qualityAssessment}</p>
                    </div>
                    <div className="text-right">
                      <div className={`text-xl font-black ${aiResult.freshnessScore > 70 ? "text-green-600" : "text-orange-500"}`}>
                        {aiResult.freshnessScore}%
                      </div>
                      <p className="text-[10px] text-indigo-400 font-bold uppercase">Freshness</p>
                    </div>
                  </div>
                )}
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700"
                >
                  Post Donation
                </button>
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="flex-1 border border-slate-300 text-slate-600 py-3 rounded-lg font-semibold hover:bg-slate-100"
                >
                  Maybe Later
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* IMAGE PREVIEW MODAL */}
      {previewImage && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setPreviewImage(null)}>
          <div className="relative max-w-2xl max-h-[90vh]">
            <button
              className="absolute -top-3 -right-3 bg-white text-slate-800 rounded-full p-2 shadow-lg hover:bg-slate-100 z-50"
              onClick={() => setPreviewImage(null)}
            >
              <X size={20} />
            </button>
            <img src={previewImage} alt="Food preview" className="max-w-full max-h-[85vh] rounded-2xl shadow-2xl object-contain" />
          </div>
        </div>
      )}

      <HelpBot />
    </div>
  );
}

export default DonorDashboard;