'use client'

import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "../../firebase";
import { useState } from "react";
import { useAuth } from "../../context/authContext";

export default function Register(){

    const {loggedIn} = useAuth();

    if(loggedIn){
        window.location.href="/";
    }
    

    const[email,setEmail] = useState(null);
    const[password,setPassword] = useState(null);

    const register = async (e) =>{
        e.preventDefault();
        
        await createUserWithEmailAndPassword(auth, email, password);
    }

    return<>
        <form>
            <input onChange={e => setEmail(e.currentTarget.value)} type="text" placeholder="Unesite vas email"/>
            <input onChange={e => setPassword(e.currentTarget.value)} type="password" placeholder="unesite vasu lozinku"/>
            <button onClick={e => register(e)}>Register</button> 
        </form>
        
    </>
}
