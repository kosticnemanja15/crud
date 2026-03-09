import Image from "next/image";
import Link from "next/link";

export default async function ProductPage({params}){
    
    const{pageSlug} = await params;

    const response = await fetch(process.env.PRODUCT_API_URL+"products/"+ pageSlug);
    const data = await response.json();

    if(response.status === 404) {
       return <h1>Ova stranica ne postoji</h1>        
    }
    
    return (

        <div className="product-single-content">
            
             <h1>{data.title}</h1>
             <p>{data.description}</p>
             <p>{data.price}</p>
             <p>{data.stock}</p>

             {data.images.map(image => (
                <Image
                    key={image}
                    src={image}
                    alt="image"
                    width="150"
                    height="100"
                />
             ))}

             

             <Link href="/">Nazad</Link>

        </div>
    )
}