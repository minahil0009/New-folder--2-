import mongoose from 'mongoose';

const vendorSchema = new mongoose.Schema({
  companyName: {
    type: String,
    required: [true, 'Company name is required'],
    trim: true
  },
  contactEmail: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true
  },
  contactPhone: {
    type: String,
    required: [true, 'Phone number is required']
  },
  location: {
    streetAddress: String,
    cityName: String,
    stateName: String,
    postalCode: String,
    countryName: String
  },
  status: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Vendor', vendorSchema);
