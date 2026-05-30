import { Link } from "react-router-dom";
import { 
  Utensils, 
  Heart, 
  Users, 
  ArrowRight, 
  Menu, 
  X, 
  Leaf,
  Building2,
  Home,
  Users2
} from "lucide-react";
import { useState } from "react";

function LandingPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [showUserTypeModal, setShowUserTypeModal] = useState(false);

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
              <Link to="/about" className="text-slate-600 hover:text-green-600 font-medium transition">About Us</Link>
              <Link to="/how-it-works" className="text-slate-600 hover:text-green-600 font-medium transition">How it Works</Link>
              <Link to="/login" className="text-green-600 font-semibold hover:text-green-700">Log In</Link>
              <button 
                onClick={() => setShowUserTypeModal(true)}
                className="bg-green-600 text-white px-5 py-2 rounded-full font-medium hover:bg-green-700 transition shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
              >
                Get Started
              </button>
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
              <Link to="/about" className="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-green-600 hover:bg-green-50">About Us</Link>
              <Link to="/login" className="block px-3 py-2 rounded-md text-base font-medium text-green-600 hover:bg-green-50">Log In</Link>
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setShowUserTypeModal(true);
                }}
                className="block w-full px-3 py-2 rounded-md text-base font-medium bg-green-600 text-white text-center mt-4"
              >
                Get Started
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* --- USER TYPE SELECTION MODAL --- */}
      {showUserTypeModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="p-8 pb-4 border-b border-slate-100">
              <h2 className="text-2xl font-bold text-slate-900 mb-2">Who are you?</h2>
              <p className="text-slate-600">Choose your role to get started</p>
            </div>

            {/* Selection Cards */}
            <div className="p-8 space-y-4">
              <Link 
                to="/donor-register"
                onClick={() => setShowUserTypeModal(false)}
                className="group flex items-center gap-4 p-6 border-2 border-slate-200 rounded-2xl hover:border-green-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-green-100 rounded-2xl flex items-center justify-center group-hover:bg-green-200 transition">
                  <Building2 className="w-8 h-8 text-green-700" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-slate-900 mb-1">Food Donor</h3>
                  <p className="text-slate-600">Restaurants, hotels, catering, wedding organizers, individuals</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 ml-auto group-hover:text-green-600 transition" />
              </Link>

              <Link 
                to="/ngo-register"
                onClick={() => setShowUserTypeModal(false)}
                className="group flex items-center gap-4 p-6 border-2 border-slate-200 rounded-2xl hover:border-blue-300 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center group-hover:bg-blue-200 transition">
                  <Users2 className="w-8 h-8 text-blue-700" />
                </div>
                <div>
                  <h3 className="font-bold text-xl text-slate-900 mb-1">NGO / Charity</h3>
                  <p className="text-slate-600">Non-profits, food banks, community organizations</p>
                </div>
                <ArrowRight className="w-5 h-5 text-slate-400 ml-auto group-hover:text-blue-600 transition" />
              </Link>
            </div>

            {/* Close Button */}
            <div className="p-6 pt-0 border-t border-slate-100">
              <button
                onClick={() => setShowUserTypeModal(false)}
                className="w-full text-slate-500 hover:text-slate-700 text-sm font-medium transition"
              >
                Maybe later
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- HERO SECTION --- */}
      <main className="pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          
          {/* Background Decor */}
          <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-green-100 rounded-full blur-3xl opacity-50"></div>
          <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-100 rounded-full blur-3xl opacity-50"></div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Left Content */}
            <div className="text-center lg:text-left z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-100 text-green-700 text-sm font-semibold mb-6">
                <span className="flex h-2 w-2 rounded-full bg-green-600"></span>
                Join the movement
              </div>
              
              <h1 className="text-5xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                Save Food, <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-emerald-500">
                  Save Lives.
                </span>
              </h1>
              
              <p className="text-lg text-slate-600 mb-8 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Connect surplus food with those in need. Our platform empowers donors and NGOs to reduce waste and build stronger communities together.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button 
                  onClick={() => setShowUserTypeModal(true)}
                  className="flex items-center justify-center gap-2 bg-green-600 text-white px-8 py-3.5 rounded-xl font-semibold hover:bg-green-700 transition shadow-lg hover:shadow-green-200"
                >
                  Start Donating <ArrowRight className="w-4 h-4" />
                </button>
                <Link 
                  to="/ngo-register"
                  className="flex items-center justify-center gap-2 bg-white text-slate-700 border border-slate-200 px-8 py-3.5 rounded-xl font-semibold hover:bg-slate-50 transition"
                >
                  Join as NGO
                </Link>
              </div>

              <div className="mt-10 flex items-center justify-center lg:justify-start gap-6 text-slate-500 text-sm font-medium">
                <div className="flex items-center gap-2">
                  <Users className="w-4 h-4 text-green-600" /> 10k+ Donors
                </div>
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-red-500" /> 500+ NGOs
                </div>
              </div>
            </div>

            {/* Right Visual (Abstract Illustration) */}
            <div className="relative z-10 flex justify-center lg:justify-end">
              <div className="relative w-full max-w-md">
                {/* Decorative Card 1 */}
                <div className="absolute top-0 -left-4 w-72 h-72 bg-blue-100 rounded-2xl rotate-6 opacity-60"></div>
                {/* Decorative Card 2 */}
                <div className="absolute bottom-0 -right-4 w-72 h-72 bg-green-100 rounded-2xl -rotate-6 opacity-60"></div>
                
                {/* Main Image Placeholder */}
                <div className="relative bg-white p-6 rounded-2xl shadow-2xl border border-slate-100">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="bg-green-100 p-3 rounded-full">
                      <Utensils className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-800">Fresh Surplus</h3>
                      <p className="text-xs text-slate-500">Just now</p>
                    </div>
                  </div>
                  <div className="h-40 bg-slate-100 rounded-xl mb-4 flex items-center justify-center text-slate-400">
                    <span className="text-sm">Food Donation Image</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-semibold text-slate-700">50kg Available</span>
                    <button className="text-green-600 text-sm font-semibold hover:underline">View Details</button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </main>

      {/* --- HOW IT WORKS PREVIEW --- */}
      <section className="bg-white py-16 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-slate-900">How it works</h2>
            <p className="mt-4 text-slate-600">
              Simple steps to make a big impact.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Step 1 */}
            <div className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition duration-300">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-green-700 font-bold text-xl">1</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Register</h3>
              <p className="text-slate-600">
                Create an account as a Donor or NGO to start donating or receiving food.
              </p>
            </div>

            {/* Step 2 */}
            <div className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition duration-300">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-blue-700 font-bold text-xl">2</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">Post Surplus Food</h3>
              <p className="text-slate-600">
                Restaurants or donors upload details about surplus food.
              </p>
            </div>

            {/* Step 3 */}
            <div className="bg-slate-50 p-8 rounded-2xl hover:shadow-lg transition duration-300">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6">
                <span className="text-purple-700 font-bold text-xl">3</span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 mb-3">NGO Pickup</h3>
              <p className="text-slate-600">
                Nearby NGOs claim the food and distribute it to people in need.
              </p>
            </div>
          </div>

          {/* VIEW FULL PAGE BUTTON */}
          <div className="text-center mt-12">
            <Link
              to="/how-it-works"
              className="inline-flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition"
            >
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <span className="text-2xl font-bold text-white">Eco<span className="text-green-500">Share</span></span>
            <p className="text-sm mt-2 text-slate-400">© 2023 Food Waste Management System.</p>
          </div>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-white transition">Privacy</a>
            <a href="#" className="hover:text-white transition">Terms</a>
            <a href="#" className="hover:text-white transition">Contact</a>
            <a href="/admin-login" className="hover:text-white transition">Admin</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default LandingPage;