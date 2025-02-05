"use client"
import { useState } from "react";
import api from "../utils/axiosInstance"
import { useRouter } from "next/navigation";

export default function LoginPage(){
    const [password,setPassword]=useState("")
    const [email,setEmail]=useState("")
    
    
    const router = useRouter()
    const handleLogin= async ()=>{

        try{
            // await api.post("auth/login",{email,password}) //this is if the request were a json file

            //request as a form:

            const formData= new URLSearchParams()
            formData.append("email",email)
            formData.append("password",password)

            const response= await api.post("/auth/login",formData,{
                headers:{
                    "Content-type":"application/x-www-form-urlencoded",
                },
                withCredentials:true
            })

            setTimeout(()=>{
                console.log("Checking cookies before loggin in 10s... ",document.cookie)
            },10000)

            if (response.status==200){
                alert("Login successful")
                console.log("Correct credentials\nThese are the cookies: ",document.cookie)
                router.push("/protected")
            }

        }catch(error){
            console.log("Something failed with the authentification buddy")
            alert("Invalid Username or Password")
        }
    }

    return(
        <div>
        <h2>
            Login
        </h2>
        <input type="text" placeholder="Email" value={email} onChange={(e)=>setEmail(e.target.value)} ></input>
        <input type="text" placeholder="Password" value={password} onChange={(e)=>setPassword(e.target.value)} ></input>
        <button onClick={handleLogin}> Click me!</button>
        </div>

    ) 

}