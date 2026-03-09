'use client'

import { useState } from "react"

export default function Register() {

     const[title,setTitle] = useState('');
     const[price,setPrice] = useState('');
     const[description,setDescription] = useState('')

     const createProd = () => {
        fetch('/api/register',{
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body:JSON.stringify({
                title:title,
                price:price,
                description:description,
              })

        })
     }

     return<>
        <form>
            <input onChange={e => setTitle(e.currentTarget.value)} type="text" placeholder="ime proizvoda"/>
            <input onChange={e => setPrice(e.currentTarget.value)} type="number" placeholder="cenu proizvoda"/>
            <input onChange={e => setDescription(e.currentTarget.value)} type="text" placeholder="opis proizvoda"/>
            <button type="button" onClick={createProd}>Dodaj proizvod</button>
        </form>
     </>
}