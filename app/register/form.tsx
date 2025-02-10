import React, { useState } from "react";

export const RegisterForm = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ email: string; password: string }>({
    email: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    let hasError = false;
    const newErrors = { email: "", password: "" };

    if (!email) {
      newErrors.email = "Email is required";
      hasError = true;
    }
    if (!password) {
      newErrors.password = "Password is required";
      hasError = true;
    }

    if (hasError) {
      setErrors(newErrors);
      return;
    }

    console.log("Register!");
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-12 w-[400px]">
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          placeholder="userexample@youremail.com"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="bg-gray-100"
        />
        {errors.email && <p>{errors.email}</p>}
      </div>
      <div className="grid w-full max-w-sm items-center gap-1.5">
        <label htmlFor="password">Password</label>
        <input
          id="password"
          placeholder="Introduce your password"
          type="password"
          className="bg-gray-100"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {errors.password && <p>{errors.password}</p>}
      </div>
      <div className="grid w-full max-w-sm">
        <button
          type="submit"
          className="w-full bg-[#F4C430] hover:bg-[#E4B420]"
        >
          Sign up
        </button>
      </div>
    </form>
  );
};
