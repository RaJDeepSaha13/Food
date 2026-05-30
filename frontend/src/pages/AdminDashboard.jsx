import { useState, useEffect } from "react";
import { 
  Users, 
  Building2, 
  Package, 
  Truck, 
  BarChart3, 
  Shield, 
  Eye, 
  Trash2, 
  Edit3, 
  CheckCircle, 
  Clock, 
  LogOut, 
  Search, 
  Filter,
  Download,
  MapPin,
  Settings
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

function AdminDashboard() {
  const navigate = useNavigate();
  
  // State management
  const [activeTab, setActiveTab] = useState("donors");
  const [stats, setStats] = useState({
    totalDonations: 0,
    pendingRequests: 0,
    completedDonations: 0
  });
  
  const [donors, setDonors] = useState([]);
  const [ngos, setNgos] = useState([]);
  const [donations, setDonations] = useState([]);

  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedUser, setSelectedUser] = useState(null);

  // Fetch real data
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [donorsRes, ngosRes, donationsRes] = await Promise.all([
          fetch("http://localhost:5000/api/admin/donors"),
          fetch("http://localhost:5000/api/admin/ngos"),
          fetch("http://localhost:5000/api/admin/donations")
        ]);

        const donorsData = await donorsRes.json();
        const ngosData = await ngosRes.json();
        const donationsData = await donationsRes.json();

        setDonors(donorsData);
        setNgos(ngosData);
        setDonations(donationsData);

        // Update stats
        setStats({
          totalDonations: donationsData.length,
          pendingRequests: donationsData.filter(d => d.status === "Pending").length,
          completedDonations: donationsData.filter(d => d.status === "Delivered" || d.status === "Completed").length
        });

      } catch (err) {
        console.error("Fetch error:", err);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000); // Poll every 5s
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate("/admin-login", { replace: true });
  };

  // Action handlers
  const handleViewDetails = (user) => {
    setSelectedUser(user);
    console.log("View details:", user);
    // You can open modal or navigate to details page
  };

  const handleEditUser = (user) => {
    console.log("Edit user:", user);
    // Navigate to edit page or open edit modal
    navigate(`/admin/edit/${user.id}`);
  };

  const handleDeleteUser = (user) => {
    if (window.confirm(`Are you sure you want to delete ${user.name}?`)) {
      console.log("Delete user:", user);
      // Implement delete logic here
    }
  };

  const handleLocationClick = (location) => {
    const encodedLocation = encodeURIComponent(location);
    window.open(`https://www.google.com/maps/search/?api=1&query=${encodedLocation}`, '_blank');
  };

  const filteredDonors = donors.filter(donor => 
    donor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    donor.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const filteredNgos = ngos.filter(ngo => 
    ngo.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    ngo.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const statusColors = {
    active: "bg-green-100 text-green-800",
    suspended: "bg-orange-100 text-orange-800",
    pending: "bg-yellow-100 text-yellow-800",
    inactive: "bg-slate-100 text-slate-800"
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-slate-200 sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-indigo-100 rounded-xl">
                <Shield className="w-6 h-6 text-indigo-600" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
                <p className="text-sm text-slate-500">Platform Management Center</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 rounded-xl text-sm">
                <Clock className="w-4 h-4" />
                <span>Online</span>
              </div>
              
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all group"
              >
                <LogOut className="w-4 h-4 group-hover:-rotate-180 transition-transform" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Top Stats - Only Total Donations, Pending, Completed */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Total Donations</p>
                <p className="text-3xl font-bold text-blue-600">{stats.totalDonations}</p>
              </div>
              <Package className="w-12 h-12 text-blue-500 bg-blue-50 rounded-xl p-3 group-hover:scale-110 transition-transform" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Pending Requests</p>
                <p className="text-3xl font-bold text-yellow-600">{stats.pendingRequests}</p>
              </div>
              <Truck className="w-12 h-12 text-yellow-500 bg-yellow-50 rounded-xl p-3 group-hover:scale-110 transition-transform" />
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-all group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-600 mb-1">Completed</p>
                <p className="text-3xl font-bold text-emerald-600">{stats.completedDonations}</p>
              </div>
              <CheckCircle className="w-12 h-12 text-emerald-500 bg-emerald-50 rounded-xl p-3 group-hover:scale-110 transition-transform" />
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Navigation Tabs (Overview removed, Settings added) */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 sticky top-24">
              <h3 className="text-lg font-bold text-slate-900 mb-6">Quick Navigation</h3>
              <nav className="space-y-2">
                <button
                  onClick={() => setActiveTab("donors")}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    activeTab === "donors"
                      ? "bg-green-50 text-green-700 border-2 border-green-200 font-semibold"
                      : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <Users size={18} />
                  Donors
                </button>
                <button
                  onClick={() => setActiveTab("ngos")}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    activeTab === "ngos"
                      ? "bg-blue-50 text-blue-700 border-2 border-blue-200 font-semibold"
                      : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <Building2 size={18} />
                  NGOs
                </button>
                <button
                  onClick={() => setActiveTab("donations")}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    activeTab === "donations"
                      ? "bg-purple-50 text-purple-700 border-2 border-purple-200 font-semibold"
                      : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <Package size={18} />
                  Donations
                </button>
                <button
                  onClick={() => setActiveTab("settings")}
                  className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all ${
                    activeTab === "settings"
                      ? "bg-indigo-50 text-indigo-700 border-2 border-indigo-200 font-semibold"
                      : "hover:bg-slate-50 text-slate-700"
                  }`}
                >
                  <Settings size={18} />
                  Settings
                </button>
              </nav>
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:col-span-3 space-y-8">
            
            {/* Donors Tab */}
            {activeTab === "donors" && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
                <div className="p-6 border-b border-slate-100 flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Donor Management</h2>
                    <p className="text-slate-600">Manage food donors and their activities</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                    <div className="relative flex-1 sm:flex-none">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search donors..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-indigo-500"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="suspended">Suspended</option>
                      <option value="pending">Pending</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">ID</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Phone</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Location</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredDonors.map((donor) => (
                        <tr key={donor._id} className="hover:bg-slate-50 transition">
                          <td className="px-6 py-4 text-sm font-medium text-slate-900">{donor._id.substring(0, 8)}...</td>
                          <td className="px-6 py-4">
                            <div className="font-semibold text-slate-900">{donor.name}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">{donor.email}</td>
                          <td className="px-6 py-4 text-sm text-slate-600">{donor.phone}</td>
                          <td className="px-6 py-4">
                            <button 
                              onClick={() => handleLocationClick(donor.location)}
                              className="flex items-center gap-1 text-xs font-semibold bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-2 py-1 rounded-full transition cursor-pointer"
                              title="View on Map"
                            >
                              <MapPin size={12} />
                              {donor.location}
                            </button>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[donor.status]}`}>
                              {donor.status.toUpperCase()}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <button 
                              onClick={() => handleViewDetails(donor)}
                              className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition"
                              title="View Details"
                            >
                              <Eye size={16} />
                            </button>
                            <button 
                              onClick={() => handleEditUser(donor)}
                              className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition"
                              title="Edit"
                            >
                              <Edit3 size={16} />
                            </button>
                            <button 
                              onClick={() => handleDeleteUser(donor)}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* NGOs Tab */}
            {activeTab === "ngos" && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100">
                <div className="p-6 border-b border-slate-100 flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">NGO Management</h2>
                    <p className="text-slate-600">Manage partner NGOs and charities</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
                    <div className="relative flex-1 sm:flex-none">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search NGOs..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <select
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value)}
                      className="border border-slate-200 rounded-xl px-4 py-2 focus:ring-2 focus:ring-blue-500"
                    >
                      <option value="all">All Status</option>
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                      <option value="inactive">Inactive</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-slate-50">
                      <tr>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">ID</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Name</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Email</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Capacity</th>
                        <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Location</th>
                                                <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                        <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredNgos.map((ngo) => (
                        <tr key={ngo._id} className="hover:bg-slate-50 transition">
                          <td className="px-6 py-4 text-sm font-medium text-slate-900">{ngo._id.substring(0, 8)}...</td>
                          <td className="px-6 py-4">
                            <div className="font-semibold text-slate-900">{ngo.name}</div>
                          </td>
                          <td className="px-6 py-4 text-sm text-slate-600">{ngo.email}</td>
                          <td className="px-6 py-4 text-sm font-medium text-slate-900">{ngo.capacity}</td>
                          <td className="px-6 py-4">
                            <button 
                              onClick={() => handleLocationClick(ngo.location)}
                              className="flex items-center gap-1 text-xs font-semibold bg-indigo-100 text-indigo-700 hover:bg-indigo-200 px-2 py-1 rounded-full transition cursor-pointer"
                              title="View on Map"
                            >
                              <MapPin size={12} />
                              {ngo.location}
                            </button>
                          </td>
                          <td className="px-6 py-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[ngo.status]}`}>
                              {ngo.status.toUpperCase()}
                            </span>
                          </td>
                          <td className="px-6 py-4 text-right space-x-2">
                            <button 
                              onClick={() => handleViewDetails(ngo)}
                              className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                              title="View Details"
                            >
                              <Eye size={16} />
                            </button>
                            <button 
                              onClick={() => handleEditUser(ngo)}
                              className="p-1.5 text-green-600 hover:bg-green-50 rounded-lg transition"
                              title="Edit"
                            >
                              <Edit3 size={16} />
                            </button>
                            <button 
                              onClick={() => handleDeleteUser(ngo)}
                              className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition"
                              title="Delete"
                            >
                              <Trash2 size={16} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Donations Tab */}
            {activeTab === "donations" && (
              <div className="space-y-6">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                  <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center">
                    <div>
                      <h2 className="text-xl font-bold text-slate-900">Recent Donations</h2>
                      <p className="text-slate-600">Latest food donation requests</p>
                    </div>
                    <div className="flex gap-3">
                      <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition">
                        <Filter size={16} />
                        Filter
                      </button>
                      <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 rounded-xl transition shadow-sm">
                        <Download size={16} />
                        Export
                      </button>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-slate-50">
                        <tr>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Donor</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Items</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Quantity</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">NGO</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Status</th>
                          <th className="px-6 py-4 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider">Created</th>
                          <th className="px-6 py-4 text-right text-xs font-semibold text-slate-600 uppercase tracking-wider">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {donations.map((donation) => (
                          <tr key={donation._id} className="hover:bg-slate-50 transition">
                            <td className="px-6 py-4">
                              <div className="font-medium text-slate-900">{donation.foodName}</div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-600">{donation.foodType}</td>
                            <td className="px-6 py-4">
                              <span className="font-semibold text-slate-900">{donation.quantity}</span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="font-medium text-slate-900">{donation.location}</div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                donation.status === "Pending" ? "bg-yellow-100 text-yellow-800" :
                                donation.status === "Accepted" ? "bg-blue-100 text-blue-800" :
                                "bg-emerald-100 text-emerald-800"
                              }`}>
                                {donation.status}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-600">
                              {new Date(donation.createdAt).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 text-right space-x-2">
                              <button className="p-1.5 text-indigo-600 hover:bg-indigo-50 rounded-lg transition">
                                <Eye size={16} />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* Settings Tab */}
            {activeTab === "settings" && (
              <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-8">
                <h2 className="text-2xl font-bold text-slate-900 mb-8">Platform Settings</h2>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="p-6 bg-gradient-to-br from-indigo-50 to-blue-50 rounded-xl border border-indigo-100">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-indigo-100 rounded-xl">
                        <Shield className="w-6 h-6 text-indigo-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">Security Settings</h3>
                        <p className="text-slate-600">Manage user permissions and access control</p>
                      </div>
                    </div>
                    <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-xl hover:bg-indigo-700 transition font-medium">
                      Configure Security
                    </button>
                  </div>
                  
                  <div className="p-6 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-100">
                    <div className="flex items-center gap-4 mb-6">
                      <div className="p-3 bg-green-100 rounded-xl">
                        <Users className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-900">User Management</h3>
                        <p className="text-slate-600">Bulk actions and user verification</p>
                      </div>
                    </div>
                    <button className="w-full bg-green-600 text-white py-2 px-4 rounded-xl hover:bg-green-700 transition font-medium">
                      Manage Users
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;