'use client'

import { useEffect, useState } from "react";
import { useAuth } from "../../app/context/authContext";
import { auth } from "../../app/firebase";
import { signOut } from "firebase/auth";

const SearchBar = () => {

    const{loggedIn} = useAuth();

    const[searchTerm,setSearchTerm] = useState("");
    const[timer,setTimer] = useState(null);
    const[searchResults,setSearchResults] = useState([]);

   const search = async (searchTerm) =>{
      const response = await fetch('https://dummyjson.com/products/search?q='+searchTerm);
      const data = await response.json();
      setSearchResults(data.products);
      
   }

   useEffect(()=> {

    if (!searchTerm.trim()) {
        setSearchResults([]);
        return;
    }

     const newTimer = setTimeout(()=>{
         search(searchTerm);
     },300);

     setTimer(newTimer);

     return () => clearTimeout(newTimer);

   },[searchTerm]);

   const logoutUser = (e) =>{
     e.preventDefault();
     signOut(auth);
     window.location.reload();
   }

  return <>
        <div>
            {loggedIn ? <button onClick={e => logoutUser(e)}>Logout</button> : <button> <a href="user/login">Login</a></button>}
        </div>
        <form>
            <input onChange={e => setSearchTerm(e.currentTarget.value)} type="text" placeholder="Unesite stavku za pretragu"/>
        </form>

        <>
           {searchResults && searchResults.map( product => (
            <p key={product.id}>{product.title}</p>
           ))}

        </>
  </>
}

export default SearchBar;