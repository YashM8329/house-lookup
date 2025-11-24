// models/House.js
import mongoose from "mongoose";

const houseSchema = new mongoose.Schema({
  houseNumber: {
    type: Number,
    required: true,
    unique: true
  },
  ownerName: {
    type: String,
    required: true
  },
  contactNumber: {
    type: String,
    default: ""
  },
  familyMembers: {
    type: [String],  // Simple list of names
    default: []
  },
  category: {
    type: String,
    default: "Residential"
  },
  ownerPhoto: {
    type: String,  // base64 image string
    default: ""
  },
  latitude: {
    type: Number,
    required: true
  },
  longitude: {
    type: Number,
    required: true
  },
  extraDetails: {
    type: String,
    default: ""
  }
});

export default mongoose.model("House", houseSchema);
