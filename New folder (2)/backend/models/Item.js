import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
    imageUrl: {
      type: String,
      trim: true
    },
  itemName: {
    type: String,
    required: [true, 'Item name is required'],
    trim: true
  },
  details: {
    type: String,
    trim: true
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Department',
    required: [true, 'Department is required']
  },
  vendor: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Vendor',
    required: [true, 'Vendor is required']
  },
  sellingPrice: {
    type: Number,
    required: [true, 'Selling price is required'],
    min: 0
  },
  purchasePrice: {
    type: Number,
    required: [true, 'Purchase price is required'],
    min: 0
  },
  stockQuantity: {
    type: Number,
    required: [true, 'Stock quantity is required'],
    min: 0,
    default: 0
  },
  reorderLevel: {
    type: Number,
    required: [true, 'Reorder level is required'],
    min: 0,
    default: 10
  },
  measurementUnit: {
    type: String,
    enum: ['unit', 'carton', 'kilogram', 'litre', 'metre'],
    default: 'unit'
  },
  batchNumber: {
    type: String,
    trim: true
  },
  expiryDate: {
    type: Date
  },
  location: {
    type: String,
    trim: true,
    default: 'Main Warehouse'
  },
  status: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Virtual for checking reorder point
itemSchema.virtual('needsReorder').get(function() {
  return this.stockQuantity <= this.reorderLevel;
});

// Ensure virtuals are included in JSON
itemSchema.set('toJSON', { virtuals: true });
itemSchema.set('toObject', { virtuals: true });

export default mongoose.model('Item', itemSchema);
