"use client"
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "../utils/axiosInstance"


export default function Logout() {
    const [message, setMessage] = useState("")
    const router = useRouter()

    useEffect(() => {

        const logouthelper = async () => {

            try {
                const response = await api.post("auth/logout")
                setMessage(response.data.message)
                alert("You have been logout successfully!!")
                router.push("/auth")

            } catch (error) {
                alert("Something failed")

            }
        }

        logouthelper()

    }, [])


    return (
        <div>
            This is the logout page
            <button>
                Log out
            </button>
            <div>
                {message ? false : message}
            </div>
        </div>
    )


}