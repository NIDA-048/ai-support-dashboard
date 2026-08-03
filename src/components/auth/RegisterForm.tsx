"use client";

import { useState } from "react";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
const [name, setName] = useState("");
const [email, setEmail] = useState("");
const [password, setPassword] = useState("");
const [confirmPassword, setConfirmPassword] = useState("");
const [loading, setLoading] = useState(false);
const [error, setError] = useState("");
const handleRegister = async (
  e: React.FormEvent<HTMLFormElement>
) => {
  e.preventDefault();

  setError("");

  if (password !== confirmPassword) {
    setError("Passwords do not match.");
    return;
  }

  setLoading(true);

  try {
    const response = await fetch("/api/auth/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name,
        email,
        password,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      setError(data.message || "Registration failed.");
      return;
    }

    alert("Registration successful!");

    router.push("/login");
  } catch (err) {
    setError("Something went wrong.");
  } finally {
    setLoading(false);
  }
};
  return (
    <div className="min-h-screen grid lg:grid-cols-2 bg-slate-100">
      {/* Left Side */}
      <div className="hidden lg:flex items-center justify-center bg-gradient-to-br from-violet-600 via-indigo-600 to-sky-500 p-12 text-white">
        <div className="max-w-md">
          <h1 className="text-5xl font-bold leading-tight">
            AI Support Dashboard
          </h1>

          <p className="mt-6 text-lg text-white/80">
            Create your account and start managing AI conversations from one beautiful dashboard.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex items-center justify-center p-6">
        <Card className="w-full max-w-md rounded-3xl shadow-2xl border-0">
          <CardContent className="p-8">

            <div className="mb-8 text-center">
              <h2 className="text-3xl font-bold">
                Create Account 🚀
              </h2>

              <p className="mt-2 text-sm text-muted-foreground">
                Register to continue.
              </p>
            </div>

            <form onSubmit={handleRegister} className="space-y-5">

  <div className="space-y-2">
    <Label htmlFor="name">Full Name</Label>

    <Input
  id="name"
  placeholder="John Doe"
  value={name}
  onChange={(e) => setName(e.target.value)}
/>
  </div>

  <div className="space-y-2">
    <Label htmlFor="email">Email Address</Label>

    <Input
  id="email"
  type="email"
  placeholder="john@example.com"
  value={email}
  onChange={(e) => setEmail(e.target.value)}
/>
  </div>

  <div className="space-y-2">

    <Label htmlFor="password">
      Password
    </Label>

    <div className="relative">

      <Input
  id="password"
  type={showPassword ? "text" : "password"}
  placeholder="Enter password"
  value={password}
  onChange={(e) => setPassword(e.target.value)}
  className="pr-10"
/>

      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
      >
        {showPassword ? (
          <EyeOff size={18} />
        ) : (
          <Eye size={18} />
        )}
      </button>

    </div>

  </div>

  <div className="space-y-2">

    <Label htmlFor="confirmPassword">
      Confirm Password
    </Label>

    <div className="relative">

      <Input
  id="confirmPassword"
  type={showConfirmPassword ? "text" : "password"}
  placeholder="Confirm password"
  value={confirmPassword}
  onChange={(e) => setConfirmPassword(e.target.value)}
  className="pr-10"
/>

      <button
        type="button"
        onClick={() =>
          setShowConfirmPassword(!showConfirmPassword)
        }
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
      >
        {showConfirmPassword ? (
          <EyeOff size={18} />
        ) : (
          <Eye size={18} />
        )}
      </button>

    </div>

  </div>

  <div className="flex items-center gap-2">
    <Checkbox id="terms" />

    <Label
      htmlFor="terms"
      className="text-sm"
    >
      I agree to the Terms & Conditions
    </Label>
  </div>

{error && (
  <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-600">
    {error}
  </div>
)}

  <Button
  type="submit"
  className="w-full h-11"
  disabled={loading}
>
  {loading ? (
    <>
      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
      Creating Account...
    </>
  ) : (
    "Create Account"
  )}
</Button>

</form>

<div className="my-6 flex items-center">
  <div className="h-px flex-1 bg-gray-200"></div>

  <span className="mx-4 text-xs uppercase tracking-widest text-gray-500">
    OR
  </span>

  <div className="h-px flex-1 bg-gray-200"></div>
</div>

<Button
  variant="outline"
  className="w-full h-11"
>
  Continue with Google
</Button>

<p className="mt-6 text-center text-sm text-muted-foreground">
  Already have an account?{" "}
  <Link
    href="/login"
    className="font-semibold text-violet-600 hover:underline"
  >
    Login
  </Link>
</p>

          </CardContent>
        </Card>
      </div>
    </div>
  );
}