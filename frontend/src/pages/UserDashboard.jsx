import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  History,
  LogOut,
  MapPin,
  CheckCircle,
  XCircle,
  Clock,
  Truck,
  Navigation,
  User,
  Save,
  Camera,
  X as XIcon
} from "lucide-react";
import HelpBot from "../components/HelpBot";

// Haversine formula — returns distance in km between two lat/lng points
function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function UserDashboard() {
  const navigate = useNavigate();
  const [activePage, setActivePage] = useState("dashboard");

  // Geolocation state
  const [userLocation, setUserLocation] = useState(null); // { lat, lng }
  const [locationError, setLocationError] = useState(null);
  const [locationLoading, setLocationLoading] = useState(true);

  const API = "http://localhost:5000/api/donations";
  const [donations, setDonations] = useState([]);

  // Sync donations from MongoDB
  useEffect(() => {
    const syncFromDB = async () => {
      try {
        const res = await fetch(API);
        const data = await res.json();
        if (data.donations) {
          setDonations(data.donations);
        }
      } catch (err) {
        console.error("Sync error:", err);
      }
    };
    syncFromDB();
    const interval = setInterval(syncFromDB, 3000);
    return () => clearInterval(interval);
  }, []);

  const [requests, setRequests] = useState([]);
  const [history, setHistory] = useState([]);
  const [acceptedDonations, setAcceptedDonations] = useState(0);
  const [requestAmount, setRequestAmount] = useState({});
  const [previewImage, setPreviewImage] = useState(null);
  const [requestedDonations, setRequestedDonations] = useState(() => new Set());

  const [profile, setProfile] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("userProfile") || "null") || {
        name: "",
        email: "",
        phone: "",
        organization: "",
        address: "",
        photo: ""
      };
    } catch {
      return { name: "", email: "", phone: "", organization: "", address: "", photo: "" };
    }
  });
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editProfile, setEditProfile] = useState({ ...profile });

  const handleProfileChange = (e) => {
    setEditProfile({ ...editProfile, [e.target.name]: e.target.value });
  };

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      alert("Image must be smaller than 2MB");
      return;
    }
    const reader = new FileReader();
    reader.onloadend = () => {
      const base64 = reader.result;
      setEditProfile({ ...editProfile, photo: base64 });
    };
    reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    setProfile(editProfile);
    localStorage.setItem("userProfile", JSON.stringify(editProfile));
    setIsEditingProfile(false);
  };

  // Fetch user's geolocation on mount
  useEffect(() => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser.");
      setLocationLoading(false);
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLocationLoading(false);
      },
      () => {
        setLocationError("Location access denied. Showing all donations.");
        setLocationLoading(false);
      },
      { timeout: 8000 }
    );
  }, []);

  // Filter donations to within 5 km; exclude already-requested ones
  const nearbyDonations = donations
    .filter((d) => !requestedDonations.has(d._id || d.id))
    .filter((d) => d.status === "Pending" || d.status === "Requested") // Only show available donations
    .filter((d) => {
      if (!userLocation) return true;
      const lat = d.lat;
      const lng = d.lng;
      if (lat === undefined || lng === undefined) return true;
      return getDistanceKm(userLocation.lat, userLocation.lng, lat, lng) <= 5;
    })
    .map((d) => ({
      ...d,
      id: d._id || d.id, // Use MongoDB _id
      distanceKm: userLocation && d.lat !== undefined
        ? getDistanceKm(userLocation.lat, userLocation.lng, d.lat, d.lng).toFixed(1)
        : null
    }));

  const handleLogout = () => {
    navigate("/user-login");
  };

  const openLocation = (location, donor) => {
    const encoded = encodeURIComponent(`${donor}, ${location}`);
    window.open(
      `https://www.google.com/maps/search/?api=1&query=${encoded}`,
      "_blank"
    );
  };

  const acceptDonation = async (donation) => {
    const id = donation._id || donation.id;
    if (userLocation && (donation.lat !== undefined && donation.lng !== undefined)) {
      const dist = getDistanceKm(userLocation.lat, userLocation.lng, donation.lat, donation.lng);
      if (dist > 5) {
        alert(`This donation is ${dist.toFixed(1)} km away and outside your 5 km radius.`);
        return;
      }
    }

    try {
      // Update status on backend
      const res = await fetch(`${API}/${id}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Accepted" })
      });

      if (res.ok) {
        const amount = requestAmount[id] || donation.quantity;
        const newRequest = {
          ...donation,
          id: id,
          requestedQuantity: amount,
          status: "Accepted",
          timeLeft: 30 * 60,
          pickupTimer: true
        };
        setRequests([newRequest, ...requests]);
        setAcceptedDonations((prev) => prev + 1);
        setRequestedDonations((prev) => new Set([...prev, id]));
      }
    } catch (err) {
      console.error("Failed to accept donation:", err);
    }
  };

  const rejectDonation = (donation) => {
    const rejected = { ...donation, status: "rejected" };
    setHistory([rejected, ...history]);
    setRequestedDonations((prev) => new Set([...prev, donation.id]));
  };

  const handlePickup = async (requestId) => {
    try {
      const res = await fetch(`${API}/${requestId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Delivered" })
      });

      if (res.ok) {
        const completed = requests.find((req) => req.id === requestId);
        if (completed) {
          setHistory((prev) => [{ ...completed, status: "Delivered" }, ...prev]);
        }
        setRequests((prev) => prev.filter((req) => req.id !== requestId));
        setAcceptedDonations((prev) => prev - 1);
      }
    } catch (err) {
      console.error("Failed to mark as picked up:", err);
    }
  };

  const handleCancel = async (requestId) => {
    try {
      // Revert status to Pending so others can see it
      const res = await fetch(`${API}/${requestId}/status`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: "Pending" })
      });

      if (res.ok) {
        const cancelled = requests.find((req) => req.id === requestId);
        if (cancelled) {
          setHistory((prev) => [{ ...cancelled, status: "Cancelled" }, ...prev]);
        }
        setRequests((prev) => prev.filter((req) => req.id !== requestId));
        setAcceptedDonations((prev) => prev - 1);
        setRequestedDonations((prev) => {
          const next = new Set(prev);
          next.delete(requestId);
          return next;
        });
      }
    } catch (err) {
      console.error("Failed to cancel request:", err);
    }
  };

  // Countdown timer
  useEffect(() => {
    const interval = setInterval(() => {
      setRequests((prev) =>
        prev.map((req) =>
          req.pickupTimer && req.status === "accepted" && req.timeLeft > 0
            ? { ...req, timeLeft: req.timeLeft - 1 }
            : req
        )
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-indigo-50 to-purple-50">
      {/* SIDEBAR */}
      <aside className="w-64 bg-white/80 backdrop-blur-lg border-r border-slate-100 flex flex-col shadow-xl">
        <div className="p-6 border-b font-bold text-xl bg-gradient-to-r from-green-500 to-green-600 text-white rounded-tl-lg">
          NGO Dashboard
        </div>
        <nav className="flex-1 p-6 space-y-2">
          <button
            onClick={() => setActivePage("dashboard")}
            className={`flex items-center gap-3 w-full p-4 rounded-2xl font-semibold transition-all ${
              activePage === "dashboard"
                ? "bg-gradient-to-r from-green-500 to-green-600 text-white shadow-lg"
                : "hover:bg-slate-100 text-slate-700"
            }`}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </button>
          <button
            onClick={() => setActivePage("requests")}
            className={`flex items-center gap-3 w-full p-4 rounded-2xl font-semibold transition-all ${
              activePage === "requests"
                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg"
                : "hover:bg-slate-100 text-slate-700"
            }`}
          >
            <Package size={20} />
            My Requests
          </button>
          <button
            onClick={() => setActivePage("history")}
            className={`flex items-center gap-3 w-full p-4 rounded-2xl font-semibold transition-all ${
              activePage === "history"
                ? "bg-gradient-to-r from-orange-500 to-orange-600 text-white shadow-lg"
                : "hover:bg-slate-100 text-slate-700"
            }`}
          >
            <History size={20} />
            History
          </button>
          <button
            onClick={() => setActivePage("profile")}
            className={`flex items-center gap-3 w-full p-4 rounded-2xl font-semibold transition-all ${
              activePage === "profile"
                ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg"
                : "hover:bg-slate-100 text-slate-700"
            }`}
          >
            <User size={20} />
            Profile
          </button>
        </nav>
        <div className="p-6 border-t bg-slate-50">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 w-full text-red-600 hover:bg-red-50 p-3 rounded-2xl font-semibold group transition-all"
          >
            <LogOut
              className="group-hover:-rotate-180 transition-transform"
              size={18}
            />
            Logout
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-8 overflow-auto">

        {/* DASHBOARD - AVAILABLE DONATIONS */}
        {activePage === "dashboard" && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50">
            <div className="p-8 border-b border-slate-100 bg-gradient-to-r from-slate-50 to-slate-100 rounded-t-3xl">
              <h1 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <Package size={28} />
                Available Food Donations
              </h1>
              {/* Location status banner */}
              {locationLoading && (
                <div className="mt-3 flex items-center gap-2 text-sm text-indigo-600 bg-indigo-50 px-4 py-2 rounded-xl w-fit">
                  <Navigation size={16} className="animate-spin" />
                  Detecting your location to show nearby donations…
                </div>
              )}
              {!locationLoading && userLocation && (
                <div className="mt-3 flex items-center gap-2 text-sm text-green-700 bg-green-50 px-4 py-2 rounded-xl w-fit">
                  <Navigation size={16} />
                  Showing donations within <strong className="mx-1">5 km</strong> of your location
                  &nbsp;·&nbsp; {nearbyDonations.length} found
                </div>
              )}
              {!locationLoading && locationError && (
                <div className="mt-3 flex items-center gap-2 text-sm text-orange-700 bg-orange-50 px-4 py-2 rounded-xl w-fit">
                  <XCircle size={16} />
                  {locationError}
                </div>
              )}
            </div>
            <div className="overflow-x-auto">
              {!locationLoading && nearbyDonations.length === 0 ? (
                <div className="text-center py-20">
                  <MapPin size={64} className="mx-auto text-slate-400 mb-4" />
                  <h3 className="text-2xl font-bold text-slate-600 mb-2">No Nearby Donations</h3>
                  <p className="text-slate-500">
                    There are no available donations within 5 km of your location.
                  </p>
                </div>
              ) : (
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-slate-50 to-slate-100 text-slate-700">
                    <tr>
                      <th className="px-6 py-4 text-left font-semibold">Image</th>
                      <th className="px-6 py-4 text-left font-semibold">Donor</th>
                      <th className="px-6 py-4 text-left font-semibold">Food</th>
                      <th className="px-6 py-4 text-left font-semibold">Available</th>
                      <th className="px-6 py-4 text-left font-semibold">Prepared</th>
                      <th className="px-6 py-4 text-left font-semibold">Expiry</th>
                      <th className="px-6 py-4 text-left font-semibold">Location</th>
                      <th className="px-6 py-4 text-left font-semibold">Request Qty</th>
                      <th className="px-6 py-4 text-left font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {nearbyDonations.map((item) => (
                      <tr
                        key={item.id}
                        className="border-t border-slate-100 hover:bg-slate-50 transition-colors"
                      >
                        <td className="px-6 py-6">
                          {item.image ? (
                            <img src={item.image} alt={item.foodName} className="w-14 h-14 rounded-xl object-cover border-2 border-slate-200 shadow-sm cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setPreviewImage(item.image)} />
                          ) : (
                            <div className="w-14 h-14 rounded-xl bg-slate-100 flex items-center justify-center">
                              <svg className="w-6 h-6 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z" />
                              </svg>
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-6 font-semibold text-slate-800">{item.donor}</td>
                        <td className="px-6 py-6">{item.food}</td>
                        <td className="px-6 py-6 font-bold text-green-600">{item.quantity}</td>
                        <td className="px-6 py-6">{item.prepared}</td>
                        <td className="px-6 py-6">{item.expiry}</td>
                        <td className="px-6 py-6">
                          <button
                            onClick={() => openLocation(item.location, item.donor)}
                            className="flex items-center gap-2 text-sm font-semibold bg-indigo-100 hover:bg-indigo-200 text-indigo-700 px-3 py-2 rounded-xl transition-all"
                          >
                            <MapPin size={16} />
                            {item.location}
                          </button>
                          {/* Distance badge */}
                          {item.distanceKm && (
                            <span className="mt-1 inline-flex items-center gap-1 text-xs text-slate-500 bg-slate-100 px-2 py-1 rounded-lg">
                              <Navigation size={11} />
                              {item.distanceKm} km away
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-6">
                          <input
                            type="number"
                            placeholder="Qty"
                            className="border-2 border-slate-200 rounded-xl px-3 py-2 w-24 text-sm focus:border-green-400 focus:outline-none focus:ring-2 focus:ring-green-200 transition-all"
                            min="1"
                            max={item.quantity}
                            onChange={(e) =>
                              setRequestAmount({
                                ...requestAmount,
                                [item.id]: parseInt(e.target.value) || 0
                              })
                            }
                          />
                        </td>
                        <td className="px-6 py-6">
                          <div className="flex gap-2">
                            <button
                              onClick={() => acceptDonation(item)}
                              className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-3 rounded-xl text-sm font-semibold hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                            >
                              <CheckCircle size={16} />
                              Accept
                            </button>
                            <button
                              onClick={() => rejectDonation(item)}
                              className="flex items-center gap-2 bg-gradient-to-r from-red-500 to-red-600 text-white px-4 py-3 rounded-xl text-sm font-semibold hover:from-red-600 hover:to-red-700 shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-1"
                            >
                              <XCircle size={16} />
                              Reject
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        )}

        {/* MY REQUESTS */}
        {activePage === "requests" && (
          <div className="space-y-6">
            <div className="p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl flex items-center gap-3">
              <Package size={24} className="text-indigo-600" />
              <h2 className="text-xl font-bold text-slate-800">
                My Requests <span className="text-indigo-600">({acceptedDonations})</span>
              </h2>
            </div>

            {requests.length === 0 ? (
              <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 text-center py-20">
                <Package size={60} className="mx-auto text-slate-400 mb-4" />
                <h3 className="text-2xl font-bold text-slate-600 mb-2">No Accepted Requests</h3>
                <p className="text-slate-500">
                  Accept some donations from the dashboard to see them here.
                </p>
              </div>
            ) : (
              requests.map((req) => (
                <div key={req.id} className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl border border-white/50 overflow-hidden hover:shadow-2xl transition-all">

                  {/* Card header */}
                  <div className="p-6 bg-gradient-to-r from-slate-50 to-slate-100 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-bold text-slate-800">{req.donor}</h3>
                      <p className="text-slate-500">{req.food}</p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-700">
                        Accepted
                      </span>
                      <p className="text-sm text-slate-600">
                        Qty: <span className="font-bold">{req.requestedQuantity}</span>
                      </p>
                    </div>
                  </div>

                  {/* Timer */}
                  {req.pickupTimer && req.status === "accepted" && (
                    <div className="px-6 py-4">
                      <div
                        className={`px-5 py-3 rounded-xl text-white font-bold text-base flex items-center justify-center gap-3 ${
                          req.timeLeft > 300
                            ? "bg-gradient-to-r from-green-500 to-emerald-500"
                            : req.timeLeft > 60
                            ? "bg-gradient-to-r from-yellow-400 to-orange-500 animate-pulse"
                            : "bg-gradient-to-r from-red-500 to-rose-600 animate-pulse"
                        }`}
                      >
                        <Clock size={18} />
                        Pickup window ends in {formatTime(req.timeLeft)}
                      </div>
                    </div>
                  )}

                  {/* Pickup info */}
                  {req.status === "accepted" && (
                    <>
                      <div className="px-6 py-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3 p-4 bg-indigo-50/50 rounded-xl">
                          <MapPin size={20} className="text-indigo-600 mt-0.5 shrink-0" />
                          <div>
                            <p className="text-xs font-semibold text-indigo-600 uppercase mb-1">Address</p>
                            <p className="text-sm text-slate-700">{req.fullAddress}</p>
                          </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-pink-50/50 rounded-xl">
                          <svg className="w-5 h-5 text-pink-600 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                          </svg>
                          <div>
                            <p className="text-xs font-semibold text-pink-600 uppercase mb-1">Contact</p>
                            <p className="text-sm text-slate-700">{req.phone || "Not provided"}</p>
                          </div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="px-6 py-4 border-t border-slate-100 flex flex-col sm:flex-row gap-3">
                        <button
                          onClick={() => openLocation(req.fullAddress, req.donor)}
                          className="flex items-center justify-center gap-2 bg-indigo-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-all w-full sm:w-auto"
                        >
                          <MapPin size={16} />
                          Open in Maps
                        </button>
                        <button
                          onClick={() => handlePickup(req.id)}
                          className="flex items-center justify-center gap-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-5 py-3 rounded-xl font-semibold hover:shadow-lg transition-all w-full sm:w-auto"
                        >
                          <Truck size={16} />
                          Picked Up
                        </button>
                        <div className="flex-1" />
                        <button
                          onClick={() => handleCancel(req.id)}
                          className="flex items-center justify-center gap-2 border-2 border-red-300 text-red-600 px-5 py-3 rounded-xl font-semibold hover:bg-red-50 transition-all w-full sm:w-auto"
                        >
                          <XCircle size={16} />
                          Cancel
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* HISTORY */}
        {activePage === "history" && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50">
            <div className="p-8 border-b border-slate-100 bg-gradient-to-r from-orange-50 to-red-50 rounded-t-3xl">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <History size={16} />
                History
              </h2>
            </div>
            <div className="p-8">
              {history.length === 0 ? (
                <div className="text-center py-20">
                  <History size={60} className="mx-auto text-slate-400 mb-4" />
                  <h3 className="text-2xl font-bold text-slate-600 mb-2">No History Yet</h3>
                  
                </div>
              ) : (
                <div className="divide-y divide-slate-100">
                  {history.map((item) => (
                    <div key={item.id} className="py-6 first:pt-4 last:pb-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      <div>
                        <h3 className="text-lg font-bold text-slate-800">{item.donor}</h3>
                        <p className="text-slate-600">{item.food} · Qty: {item.requestedQuantity || item.quantity}</p>
                        <p className="text-xs text-slate-400">{item.createdAt || ""}</p>
                      </div>
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-semibold w-fit ${
                          item.status === "completed"
                            ? "bg-green-100 text-green-700"
                            : item.status === "cancelled"
                            ? "bg-orange-100 text-orange-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.status === "completed" ? "Picked Up" : item.status === "cancelled" ? "Cancelled" : "Rejected"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* PROFILE */}
        {activePage === "profile" && (
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl shadow-2xl border border-white/50 p-8">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-800 flex items-center gap-3">
                <User size={28} />
                My Profile
              </h2>
              <button
                onClick={isEditingProfile ? saveProfile : () => { setEditProfile({ ...profile }); setIsEditingProfile(true); }}
                className="flex items-center gap-2 bg-purple-600 text-white px-5 py-2 rounded-xl font-semibold hover:bg-purple-700 transition-all"
              >
                <Save size={16} />
                {isEditingProfile ? "Save" : "Edit"}
              </button>
            </div>

            {/* Profile Picture */}
            <div className="flex items-center gap-6 mb-8 p-6 bg-purple-50/50 rounded-2xl border border-purple-100">
              <div className="relative">
                {editProfile.photo ? (
                  <img src={editProfile.photo} alt="Profile" className="w-24 h-24 rounded-full object-cover border-4 border-purple-300 shadow-lg" />
                ) : (
                  <div className="w-24 h-24 rounded-full bg-purple-200 flex items-center justify-center border-4 border-purple-300 shadow-lg">
                    <User size={36} className="text-purple-600" />
                  </div>
                )}
                {isEditingProfile && (
                  <label className="absolute -bottom-1 -right-1 bg-purple-600 text-white p-2 rounded-full cursor-pointer hover:bg-purple-700 shadow-md transition-all hover:scale-110">
                    <Camera size={14} />
                    <input type="file" accept="image/*" onChange={handlePhotoUpload} className="hidden" />
                  </label>
                )}
              </div>
              <div>
                <h3 className="font-bold text-lg text-slate-800">{editProfile.name || (isEditingProfile ? "Your Name" : "Not set")}</h3>
                <p className="text-slate-500">{editProfile.email || (isEditingProfile ? "your@email.com" : "No email set")}</p>
                {isEditingProfile && <p className="text-xs text-slate-400 mt-1">Click the camera icon to change your photo (max 2MB)</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[
                { label: "Full Name", name: "name", type: "text", placeholder: "John Doe" },
                { label: "Email", name: "email", type: "email", placeholder: "john@example.com" },
                { label: "Phone", name: "phone", type: "tel", placeholder: "+91 9876543210" },
                { label: "Organization", name: "organization", type: "text", placeholder: "NGO Name" },
                { label: "Address", name: "address", type: "text", placeholder: "Your address" }
              ].map((field) => (
                <div key={field.name}>
                  <label className="block text-sm font-medium text-slate-600 mb-1">{field.label}</label>
                  {isEditingProfile ? (
                    <input
                      name={field.name}
                      type={field.type}
                      value={editProfile[field.name] || ""}
                      onChange={handleProfileChange}
                      placeholder={field.placeholder}
                      className="w-full border-2 border-slate-200 rounded-xl px-4 py-3 focus:border-purple-400 focus:outline-none focus:ring-2 focus:ring-purple-200 transition-all"
                    />
                  ) : (
                    <p className="text-slate-800 font-medium py-3">{profile[field.name] || <span className="text-slate-400 italic">Not set</span>}</p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

      <HelpBot />
      </main>
    </div>
  );
}

export default UserDashboard;