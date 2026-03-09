'use client'

import { useState } from "react"
import { useAuth } from "../../context/authContext";
import { auth } from "../../firebase";
import { signInWithEmailAndPassword } from "firebase/auth";


export default function Login(){

    

    const{loggedIn} = useAuth();

    const[email,setEmail] = useState(null);
    const[password,setPassword] = useState(null);

    const loginUser = async (e) => {
        e.preventDefault();
        if(email === null || password === null){
            alert("niste uneli ime ili sifru ");
            return;
        }

        signInWithEmailAndPassword(auth, email, password);


        
    }

    return <>
         <form>
            <input onChange={(e) => setEmail(e.currentTarget.value)} type="text" placeholder="Unesite vasu email adresu"/>
            <input onChange={(e) => setPassword(e.currentTarget.value)} type="password" placeholder="Unesite vasu lozinku"/>
            <button type="button" onClick={loginUser}>Login</button>
         </form>
    </>
}