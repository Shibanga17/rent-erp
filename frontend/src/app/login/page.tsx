"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Home } from "lucide-react";

import { api } from "@/lib/api";
import { LoginResponse } from "@/types/auth";

import { useAuth } from "@/context/AuthContext";



export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  
  
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError("");

    try {
      setLoading(true);

      const response = await api<LoginResponse>(
        "/auth/login",
        {
          method: "POST",
          body: JSON.stringify({
            email,
            password,
          }),
        }
      );


      login(response.access_token, response.user);

      if (response.user.role === "OWNER") {
        router.push("/owner/dashboard");
      } else {
        router.push("/dashboard");
      }
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Login failed.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex text-slate-900 relative">
      {/* Left Side */}
      <div
        className="hidden lg:flex flex-col justify-between w-1/2 text-white p-12 relative overflow-hidden bg-slate-900 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(rgba(15,23,42,.8), rgba(15,23,42,.8)), url('/background.jpg')",
        }}
      >
        <Link href="/" className="flex items-center gap-3 w-fit">
          <div className="w-10 h-10 bg-[#5b52f6] rounded-xl flex items-center justify-center text-white shadow-lg">
            <Home size={22} />
          </div>

          <span className="text-2xl font-bold tracking-tight">
            RentERP
          </span>
        </Link>

        <div className="my-auto pl-5 border-l-[3px] border-[#5b52f6] space-y-2">
          <p className="text-xl text-slate-300">
            Welcome back to{" "}
            <span className="font-semibold text-white">
              RentERP.
            </span>
          </p>

          <p className="text-xl text-slate-300">
            Pick up right where you{" "}
            <span className="font-semibold text-white">
              left off.
            </span>
          </p>
        </div>

        <div className="bg-slate-800/40 p-6 rounded-2xl backdrop-blur-md border border-white/10 max-w-lg">
          <div className="text-[#5b52f6] text-4xl font-serif leading-none mb-2">
            “
          </div>

          <p className="text-slate-200">
            Your complete property dashboard is just a
            secure login away.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex justify-center items-center p-8 bg-white">
        <div className="w-full max-w-md">

          <div className="mb-8">
            <h2 className="text-3xl font-bold">
              Sign in to your account
            </h2>

            <p className="text-sm text-slate-500">
              Enter your email and password.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div>

              <label className="block text-sm mb-1">
                Email
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200"
              />

            </div>

            <div>

              <label className="block text-sm mb-1">
                Password
              </label>

              <input
                type="password"
                required
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                className="w-full px-4 py-2.5 rounded-lg border border-slate-200"
              />

            </div>

            {error && (
              <p className="text-red-500 text-sm">
                {error}
              </p>
            )}

            <button
              disabled={loading}
              className="w-full bg-[#5b52f6] text-white py-3 rounded-lg disabled:opacity-50"
            >
              {loading
                ? "Signing In..."
                : "Sign In"}
            </button>

          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-[#5b52f6]"
            >
              Sign up here
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
}