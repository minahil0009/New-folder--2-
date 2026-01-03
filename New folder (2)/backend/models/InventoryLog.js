import mongoose from 'mongoose';

const inventoryLogSchema = new mongoose.Schema({
  item: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Item',
    required: [true, 'Item is required']
  },
  transactionType: {
    type: String,
    enum: ['incoming', 'outgoing'],
    required: [true, 'Transaction type is required']
  },
  amount: {
    type: Number,
    required: [true, 'Amount is required'],
    min: 1
  },
  beforeQuantity: {
    type: Number,
    required: true
  },
  afterQuantity: {
    type: Number,
    required: true
  },
  notes: {
    type: String,
    trim: true
  },
  recordedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }
}, {
  timestamps: true
});

export default mongoose.model('InventoryLog', inventoryLogSchema);
