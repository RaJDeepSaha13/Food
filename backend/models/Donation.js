const mongoose = require("mongoose");

const donationSchema = new mongoose.Schema({
  foodName: String,
  quantity: String,
  foodType: String,
  preparedTime: String,
  expiryTime: String,
  location: String,
  notes: String,
  image: String,
  lat: Number,
  lng: Number,
  donor: String,
  fullAddress: String,
  phone: String,
  status: {
    type: String,
    default: "Pending"
  },
  createdAt: {
    type: String,
    default: () => new Date().toLocaleString()
  }
}, { timestamps: true });

module.exports = mongoose.model("Donation", donationSchema);
