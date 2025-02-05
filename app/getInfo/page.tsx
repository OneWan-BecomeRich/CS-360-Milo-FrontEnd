"use client"
import { useEffect, useState } from "react"
import api from "../utils/axiosInstance"
import { useRouter } from "next/navigation"

interface User {
    name: string,
    email: string,
    subscriptionplan: string
}

export default function GetInfo() {
    const [userList, setUserList] = useState<User[]>([])
    const [loading, setLoading] = useState(true)
    const router = useRouter()

    useEffect(() => {
        const authenticate = async () => {
            try {
                await api.get("/auth/protected")

            } catch (error) {
                alert("Sorry you do not have accesss to this page")
                router.push("/auth")
            }

        }
        const getInfoHelper = async () => {
            try {
                const response = await api.get<User[]>("/users")
                setUserList(response.data)
                console.log("Fetching successful")
                setLoading(false)
            } catch (error) {
                alert("Something failed while fetchg the data")
            }
        }
        authenticate()
        getInfoHelper()
    }
        , [])




    return <div>
        <h1>Users List:</h1>
        {
            loading ? <p>Loading...</p> : (
            <table>
        
                <thead>
                    <tr>
                        <th style={{ padding: "10px 20px" }}>Name</th>
                        <th>Email</th>
                        <th>Subscription Plan</th>
                    </tr>
                </thead>

                <tbody>
                    {
                        userList.map((user, index) => (
                            <tr key={index}>
                                <td style={{ padding: "10px 20px" }}>{user.name}</td>
                                <td style={{ padding: "10px 20px" }}>{user.email}</td>
                                <td>{user.subscriptionplan}</td>
                            </tr>
                        ))
                    }
                </tbody>

            </table>)

        }
    </div>
}