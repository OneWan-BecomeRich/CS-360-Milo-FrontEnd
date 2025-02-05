"use client"
import { useEffect, useState } from "react"
import api from "../utils/axiosInstance"

interface User {
    name: string,
    email: string,
    subscriptionplan: string
}

export default function GetInfo() {
    const [userList, setUserList] = useState<User[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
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
        getInfoHelper()
    }
        , [])




    return <div>
        <h1>
            Users List:
        </h1>
        {
            loading ? loading : (<table>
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