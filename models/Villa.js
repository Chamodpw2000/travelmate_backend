import { model } from "mongoose";

const VillaModel = model("Villas", {
  id: {
    type: Number,
    required: true,
  },
  type: {
    type: String,
    default: "Villas",
  },
  name: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  amenities: {
    type: [String],
    required: true,
  },
  propertyType: {
    type: String,
    required: true,
  },
  contactNumber: {
    type: String, 
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  email: {
    type: String, 
    required: false, 
  },
  website: {
    type: String,
    required: false, 
  },
  checkInOut: {
    type: [Array], // Array of objects with checkIn and checkOut times
    required: true,
  },
  priceRange: {
    type: [String], 
    required: false,
  },
  bedrooms: {
    type: Number,
    required: true,
    min: 1,
  },
  bathrooms: {
    type: Number,
    required: true,
    min: 1,
  },
  maxGuests: {
    type: Number,
    required: true,
    min: 1,
  },
  rating: {
    type: Number,
    default: 0,
    min: 0,
    max: 5,
  },
  isApprovedByAdmin: {
    type: Boolean,
    default: false,
  },
  cardImages: {
    type: [String],
    default: [],
  },
  caroImages: {
    type: [String],
    default: [],
  },
  mainImages: {
    type: [String],
    default: [],
  },
  miniDescription: {
    type: String,
  },
  images: {
    type: [String],
    default: [],
  },
  area: {
    type: String,
  },
});

export { VillaModel };