import { Link } from "react-router-dom";
import { 
  MapPin, 
  Camera, 
  Clock, 
  Search, 
  CheckCircle, 
  XCircle, 
  Truck, 
  Users, 
  UtensilsCrossed,
  ShieldCheck,
  ArrowRight,
  Menu,
  X,
  Leaf
} from "lucide-react";
import { useState } from "react";

function HowItWorks() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800">
      
      {/* --- NAVBAR --- */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md shadow-sm z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer">
              <div className="bg-green-600 p-2 rounded-lg">
                <Leaf className="h-6 w-6 text-white" />
              </div>
              <span className="font-bold text-xl tracking-tight text-green-800">
                Eco<span className="text-green-600">Share</span>
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-slate-600 hover:text-green-600 font-medium transition">Home</Link>
              <Link to="/how-it-works" className="text-green-600 font-medium transition">How it Works</Link>
              <Link to="/login" className="text-slate-600 font-medium hover:text-green-600">Log In</Link>
              <Link 
                to="/donor-register" 
                className="bg-green-600 text-white px-5 py-2 rounded-full font-medium hover:bg-green-700 transition shadow-md"
              >
                Get Started
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center">
              <button 
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-slate-600 hover:text-green-600 focus:outline-none"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <Link to="/" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-green-600 hover:bg-green-50">Home</Link>
              <Link to="/how-it-works" className="block px-3 py-2 rounded-md text-base font-medium text-green-600 hover:bg-green-50">How it Works</Link>
              <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-green-600 hover:bg-green-50">Log In</Link>
              <Link to="/donor-register" className="block px-3 py-2 rounded-md text-base font-medium bg-green-600 text-white text-center mt-4">Get Started</Link>
            </div>
          </div>
        )}
      </nav>

      {/* --- HERO SECTION --- */}
      <div className="pt-32 pb-16 bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4">
            How <span className="text-green-600">EcoShare</span> Works
          </h1>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            Connecting surplus food from restaurants and events with NGOs in your community. 
            Simple, transparent, and impactful.
          </p>
        </div>
      </div>

      {/* --- STEPS SECTION --- */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Step 1: Donor Posting */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-50 rounded-bl-full -mr-10 -mt-10"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-green-100 p-3 rounded-full">
                      <Camera className="w-6 h-6 text-green-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800">1. Post Surplus Food</h3>
                  </div>
                  <p className="text-slate-600 mb-6">
                    Restaurants, hotels, and catering services can quickly list leftover food.
                  </p>
                  <div className="space-y-4">
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                      <label className="text-xs font-semibold text-slate-500 uppercase">Food Condition</label>
                      <div className="flex items-center gap-2 mt-1">
                        <div className="w-3 h-3 rounded-full bg-green-500"></div>
                        <span className="text-sm font-medium">Fresh & Safe</span>
                      </div>
                    </div>
                    <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                      <label className="text-xs font-semibold text-slate-500 uppercase">Expiry Time</label>
                      <div className="flex items-center gap-2 mt-1">
                        <Clock className="w-4 h-4 text-slate-400" />
                        <span className="text-sm font-medium">Good for 4 hours</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 order-1 md:order-2 text-center md:text-left">
              <div className="inline-block bg-green-100 text-green-700 px-4 py-1 rounded-full text-sm font-bold mb-4">
                For Donors
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Verify & Post in Seconds
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                To ensure safety and trust, we require donors to verify the food's condition and remaining shelf life.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Upload a photo of the food</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Specify exact quantity available</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-500" />
                  <span>Set a "Good Until" time</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Step 2: NGO Search */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-12 mb-24">
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-10 -mt-10"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-blue-100 p-3 rounded-full">
                      <Search className="w-6 h-6 text-blue-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800">2. Search Nearby</h3>
                  </div>
                  <p className="text-slate-600 mb-6">
                    NGOs can search for available food based on their location.
                  </p>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 mb-4">
                    <div className="flex items-center gap-2 text-slate-500 mb-2">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">Location: Downtown Area</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-2 bg-white rounded shadow-sm">
                        <span className="text-sm font-medium">Hotel Grand (50kg)</span>
                        <span className="text-xs text-green-600 font-bold">2km away</span>
                      </div>
                      <div className="flex justify-between items-center p-2 bg-white rounded shadow-sm">
                        <span className="text-sm font-medium">City Wedding Hall (120kg)</span>
                        <span className="text-xs text-green-600 font-bold">3.5km away</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 order-1 md:order-2 text-center md:text-left">
              <div className="inline-block bg-blue-100 text-blue-700 px-4 py-1 rounded-full text-sm font-bold mb-4">
                For NGOs
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Find Food Near You
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                Our smart map helps you locate surplus food from restaurants and events in your vicinity.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-500" />
                  <span>Filter by distance and quantity</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-500" />
                  <span>View food details and photos</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-blue-500" />
                  <span>Check expiry times instantly</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Step 3: Request & Allocation */}
          <div className="flex flex-col md:flex-row items-center gap-12 mb-24">
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-bl-full -mr-10 -mt-10"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-purple-100 p-3 rounded-full">
                      <Users className="w-6 h-6 text-purple-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800">3. Request & Allocate</h3>
                  </div>
                  <p className="text-slate-600 mb-6">
                    NGOs can accept the full amount or request a specific portion.
                  </p>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <div className="flex justify-between items-center mb-4">
                      <span className="font-bold text-slate-800">Request Amount</span>
                      <span className="text-sm text-slate-500">Available: 50kg</span>
                    </div>
                    <div className="flex gap-2">
                      <button className="flex-1 bg-white border border-slate-300 py-2 rounded text-sm font-medium hover:bg-slate-50">
                        Reject
                      </button>
                      <button className="flex-1 bg-purple-600 text-white py-2 rounded text-sm font-medium hover:bg-purple-700">
                        Accept 30kg
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 mt-2 text-center">
                      Remaining 20kg will be passed to other NGOs
                    </p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="w-full md:w-1/2 order-1 md:order-2 text-center md:text-left">
              <div className="inline-block bg-purple-100 text-purple-700 px-4 py-1 rounded-full text-sm font-bold mb-4">
                Smart Allocation
              </div>
              <h2 className="text-3xl font-bold text-slate-900 mb-4">
                Flexible Distribution
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                Not all NGOs need the full amount. Request exactly what you need.
              </p>
              <ul className="space-y-3">
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-purple-500" />
                  <span>Accept or reject requests</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-purple-500" />
                  <span>Specify exact quantity needed</span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-purple-500" />
                  <span>Surplus automatically shared with others</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Step 4: Pickup */}
          <div className="flex flex-col md:flex-row-reverse items-center gap-12">
            <div className="w-full md:w-1/2 order-2 md:order-1">
              <div className="bg-white p-8 rounded-2xl shadow-xl border border-slate-100 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-orange-50 rounded-bl-full -mr-10 -mt-10"></div>
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="bg-orange-100 p-3 rounded-full">
                      <Truck className="w-6 h-6 text-orange-600" />
                    </div>
                    <h3 className="text-2xl font-bold text-slate-800">4. Pickup & Deliver</h3>
                  </div>
                  <p className="text-slate-600 mb-6">
                    Once accepted, an NGO representative picks up the food directly.
                  </p>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
  <div className="flex items-center justify-between mb-3">
    <span className="text-sm font-medium text-slate-700">
      Pickup Status
    </span>
    <span className="text-xs text-green-600 font-bold">
      Ready for Pickup
    </span>
  </div>

  <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm">
    <Truck className="w-5 h-5 text-orange-500" />
    <div>
      <p className="text-sm font-medium text-slate-700">
        NGO Volunteer on the way
      </p>
      <p className="text-xs text-slate-500">
        Estimated arrival: 20 minutes
      </p>
    </div>
  </div>

  <div className="flex items-center gap-3 bg-white p-3 rounded-lg shadow-sm mt-3">
    <ShieldCheck className="w-5 h-5 text-green-500" />
    <div>
      <p className="text-sm font-medium text-slate-700">
        Safe Food Handling
      </p>
      <p className="text-xs text-slate-500">
        Food packed and transported safely
      </p>
    </div>
  </div>
</div>
</div>
</div>
</div>

<div className="w-full md:w-1/2 order-1 md:order-2 text-center md:text-left">
  <div className="inline-block bg-orange-100 text-orange-700 px-4 py-1 rounded-full text-sm font-bold mb-4">
    Delivery
  </div>

  <h2 className="text-3xl font-bold text-slate-900 mb-4">
    Quick Pickup & Distribution
  </h2>

  <p className="text-lg text-slate-600 mb-6">
    NGOs arrange quick pickup so the food reaches people while it is still fresh and safe.
  </p>

  <ul className="space-y-3">
    <li className="flex items-center gap-3">
      <CheckCircle className="w-5 h-5 text-orange-500" />
      <span>Instant pickup notifications</span>
    </li>

    <li className="flex items-center gap-3">
      <CheckCircle className="w-5 h-5 text-orange-500" />
      <span>Track pickup status</span>
    </li>

    <li className="flex items-center gap-3">
      <CheckCircle className="w-5 h-5 text-orange-500" />
      <span>Food delivered to people in need</span>
    </li>
  </ul>
</div>
</div>
</div>
</section>

{/* --- CTA SECTION --- */}
<section className="py-20 bg-green-600 text-white text-center">
  <div className="max-w-4xl mx-auto px-4">
    <h2 className="text-4xl font-bold mb-4">
      Ready to Make an Impact?
    </h2>
    <p className="text-lg mb-8 text-green-100">
      Join EcoShare and help reduce food waste while feeding communities.
    </p>

    <Link
      to="/donor-register"
      className="inline-flex items-center gap-2 bg-white text-green-700 px-6 py-3 rounded-full font-semibold hover:bg-green-100 transition"
    >
      Get Started
      <ArrowRight className="w-5 h-5" />
    </Link>
  </div>
</section>

</div>
);
}

export default HowItWorks;