
"use client";

import { useEffect, useState } from "react";
import { collection, deleteDoc, doc, updateDoc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";
import AddProduct from "../../docs/components/addProducts";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState(null);
  const [editIme, setEditIme] = useState("");
  const [editCena, setEditCena] = useState("");

 useEffect(() => {
  const prodList = onSnapshot(
    collection(db, "proizvodi"),
    (snapshot) => {
      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts(items);
      setLoading(false);
    }
  );

  return () => prodList();
}, []);

  if (loading) return <p>Loading...</p>;


   const handleDelete = async(id) => {
       await deleteDoc(doc(db,"proizvodi",id));
   }

    const startEdit = (product) => {
    setEditingId(product.id);
    setEditIme(product.ime);
    setEditCena(product.cena);
    };

    const handleUpdate = async () => {
        if(!editIme.trim() || !editCena){
            return;
        }
    try {
        const productRef = doc(db, "proizvodi", editingId);

        await updateDoc(productRef, {
        ime: editIme,
        cena: Number(editCena),
        });

        setEditingId(null);
    } catch (error) {
        console.error("Greška pri update:", error);
    }
    };   

  return (<>
      
        <div>
            
            <h1>Proizvodi</h1>
            <AddProduct/>
            {products.length === 0 && <p>No products found.</p>}

            <div className="product-flex">
                {products.map((product) => (
                <div key={product.id} className="product-box">

                    {editingId === product.id ? (
                    <>
                      <div className="edit-holder">
                        <label>Edit product name</label>
                        <input
                        value={editIme}
                        onChange={(e) => setEditIme(e.target.value)}
                        />
                        
                        <label>Edit product price</label>
                        <input
                        type="number"
                        value={editCena}
                        onChange={(e) => setEditCena(e.target.value)}
                        />

                        <button onClick={handleUpdate}>Save</button>
                      </div>

                    </>
                    ) : (
                    <>
                        <h3>{product.ime}</h3>
                        <p>{product.cena} RSD</p>

                        <button onClick={() => startEdit(product)}>
                        Edit
                        </button>
                        <button onClick={() => handleDelete(product.id) }>Delete</button>
                    </>
                    )}

                </div>
                ))}
            </div>
        </div>
  </>

  );
}