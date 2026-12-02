import 'dotenv/config';
import mongoose from 'mongoose';
import Product from '../models/Product.js';
const products=[
 ['Tomatoes','Fresh Vegetables','1 kg',28,40,'Fresh, ripe tomatoes'],['Potatoes','Fresh Vegetables','1 kg',24,32,'Everyday cooking potatoes'],['Onions','Fresh Vegetables','1 kg',30,42,'Quality onions'],['Cucumber','Fresh Vegetables','500 g',18,28,'Fresh cucumber'],['Spinach','Fresh Vegetables','1 bunch',20,30,'Leafy greens'],['Carrots','Fresh Vegetables','500 g',25,35,'Crunchy carrots'],
 ['Wheat Atta','Staples & Atta','5 kg',210,260,'Whole wheat flour'],['Basmati Rice','Staples & Atta','1 kg',95,125,'Aromatic basmati rice'],['Toor Dal','Staples & Atta','1 kg',125,155,'Premium split pigeon peas'],['Sugar','Staples & Atta','1 kg',42,50,'Fine white sugar'],
 ['Milk','Dairy & Bakery','1 litre',56,62,'Fresh toned milk'],['Paneer','Dairy & Bakery','200 g',78,95,'Soft fresh paneer'],['Curd','Dairy & Bakery','400 g',35,42,'Creamy curd'],['Bread','Dairy & Bakery','400 g',38,45,'Fresh sliced bread'],
 ['Sunflower Oil','Oils & Ghee','1 litre',125,155,'Refined sunflower oil'],['Desi Ghee','Oils & Ghee','500 ml',310,360,'Rich aromatic ghee'],['Dishwash Liquid','House Cleaning','500 ml',85,110,'Everyday dishwashing liquid'],['Detergent','House Cleaning','1 kg',105,135,'Laundry detergent'],['Apples','Fruits','1 kg',140,180,'Crisp apples'],['Bananas','Fruits','1 dozen',50,65,'Fresh bananas']
].map((p,i)=>({name:p[0],category:p[1],unit:p[2],price:p[3],marketPrice:p[4],description:p[5],featured:i<4,inStock:true,image:''}));
try{await mongoose.connect(process.env.MONGODB_URI);await Product.deleteMany({});await Product.insertMany(products);console.log(`Seeded ${products.length} products`);await mongoose.disconnect();}catch(e){console.error(e);process.exit(1);}
