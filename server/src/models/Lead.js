import mongoose from 'mongoose';
const leadSchema = new mongoose.Schema({
  societyName: { type: String, required: true, trim: true }, contactPerson: { type: String, required: true, trim: true },
  phone: { type: String, required: true }, flats: { type: Number, min: 1 }, needs: { type: String, default: '' },
  type: { type: String, enum: ['bulk-enquiry','newsletter'], default: 'bulk-enquiry' }, email: String
}, { timestamps: true });
export default mongoose.model('Lead', leadSchema);
