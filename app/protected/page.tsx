"use client"
import { useState,useEffect } from "react"
import api from "../utils/axiosInstance"
import { useRouter } from "next/navigation"


export default function ProtectedPage(){
    const router = useRouter()
    const [message,setMessage]=useState("")
    console.log("Checking cookies before making request:", document.cookie);

    useEffect(()=>{

        const fetchInfoProtectedPage = async ()=>{
            try{
                const response = await api.get("/auth/protected",{
                    withCredentials:true
                })
                setMessage(response.data.message)

            }catch(error){
                alert("Access denied")
                console.log("We encounter an error",error)
                router.push("/auth")
            }

        }

        fetchInfoProtectedPage()


    },
    [router]
)

    return <div>
        <h1>
            {message? message: "loading..."}
        </h1>
    </div>
}