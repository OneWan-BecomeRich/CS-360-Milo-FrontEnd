"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function LoginForm() {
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
        <form className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              placeholder="userexample@youremail.com"
              type="email"
              required
              className="bg-gray-100"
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
            />
          </div>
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
