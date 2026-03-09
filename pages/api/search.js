import { searchProductByQuery } from "../../docs/services/productService"


export default async function handler(req,res) {
    
    if(!req.query.pretraga){
        res.status(400).json({message:"Niste prosledili parametar za pretragu"})
    }

    const data = await searchProductByQuery(req.query.pretraga);
    console.log(data);

    res.status(200).json(data);

    
}