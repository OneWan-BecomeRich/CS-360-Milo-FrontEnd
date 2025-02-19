"use client";
import { FormEvent, useEffect, useState } from "react";
import api from "../utils/axiosInstance"
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginForm() {

  const [password, setPassword] = useState("")
  const [email, setEmail] = useState("")



    const router = useRouter()
    const [message, setMessage] = useState("")

    useEffect(() => {

      const fetchInfoProtectedPage = async () => {
        try {
          const response = await api.get("/auth/protected")
          setMessage(response.data.message)
          router.push("/dashboard")
        } catch (error) {

        }

      }

      fetchInfoProtectedPage()


    },
      [router]
    )

    const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
      e.preventDefault()

      try {
        // await api.post("auth/login",{email,password}) //this is if the request were a json file
        //request as a form:

        const formData = new URLSearchParams()
        formData.append("email", email)
        formData.append("password", password)

        const response = await api.post("/auth/login", formData, {
          headers: {
            "Content-type": "application/x-www-form-urlencoded",
          }
        })

        if (response.status == 200) {
          alert("Login successful")
          router.push("/protected")
        }

      } catch (error) {
        console.log("Something failed with the authentification buddy!!", error)
        alert("Invalid Username or Password")
      }
    }


    return (
      <div className="flex min-h-screen items-center justify-center bg-white p-4">
        <div className="w-full max-w-sm space-y-8">
          <div className="flex flex-col items-center space-y-2">
            <div className="relative h-32 w-32">
              <div className="absolute inset-0 rounded-full bg-[#F4C430]">
                <div className="flex h-full items-center justify-center">
                  <span className="text-3xl font-serif text-white">MILO</span>
                </div>
              </div>
            </div>
            <h1 className="text-2xl font-semibold tracking-tight">Log in</h1>
            <p className="text-sm text-gray-500">
              Please log in with your Milo account
            </p>
          </div>
          <form className="space-y-6" onSubmit={handleLogin}>
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                placeholder="userexample@youremail.com"
                type="email"
                required
                className="bg-gray-100"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                placeholder="Introduce your password"
                type="password"
                required
                className="bg-gray-100"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <Link className="text-amber-500 hover:underline" href="/ResetPassword">
            Forgot your password?
          </Link>
            <Button
              className="w-full bg-[#F4C430] hover:bg-[#E4B420]"
              type="submit"
            >
              Log in
            </Button>
          </form>
        </div>
      </div>
    );
  }