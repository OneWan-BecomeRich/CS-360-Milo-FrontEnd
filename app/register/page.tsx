"use client";

import Link from "next/link";
import { RegisterForm } from "./form";

export default function signuppage() {
  return (
    <div className="h-screen w-screen flex justify-center items-center bg-amber-100">
      <div className="shadow-xl px-8 pb-8 pt-12 bg-white rounded-xl space-y-12">
        <h1 className="font-semibold text-2xl py-2">Create your Account</h1>
        <RegisterForm />
        <p>
          Have an account?{" "}
          <Link className="text-amber-500 hover:underline" href="/login">
            Register
          </Link>{" "}
        </p>
      </div>
    </div>
  );
}
