import Image from "next/image";
import Link from "next/link";
import getAllProducts from "../docs/services/productService";

export default async function Home() {

 const data = await getAllProducts();

  return (
      <>
        <div className="content-holder">
          <h1>Proizvodi</h1>
          <div className="products-holder">
            {data.products.map(product => (
              <div key={product.id} className="product-box">
                <Image src={product.thumbnail} alt={product.title} width="150" height="100"/>
                <p className="product-title">{product.title}</p>
                <p>{product.description}</p>
                <p>{product.price}</p>
                <Link href={`/products/${product.id}`}>
                      Pogledaj proizvod
                </Link>

              </div>
            ))}
          </div>
        </div>
      </>
  );
}
