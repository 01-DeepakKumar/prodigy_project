import {products} from './constants/data.js';
import product from './model/product_schema.js';

const DefaultData =async() =>{
    try{
        
        await product.insertMany(products);
        console.log("data added");
    }
    catch{
        console.log(`Error while handling data`,error.message);
    }
    
}
export default DefaultData ;