import mongoose from 'mongoose';
const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, enum: ['Fresh Vegetables','Staples & Atta','Dairy & Bakery','Oils & Ghee','House Cleaning','Fruits'] },
  unit: { type: String, default: '1 kg' },
  price: { type: Number, required: true, min: 0 },
  marketPrice: { type: Number, required: true, min: 0 },
  image: { type: String, default: '' },
  description: { type: String, default: '' },
  inStock: { type: Boolean, default: true },
  featured: { type: Boolean, default: false }
}, { timestamps: true });
export default mongoose.model('Product', productSchema);
