"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Home, Key } from "lucide-react";

import { api } from "@/lib/api";
import { RegisterResponse, UserRole } from "@/types/auth";

export default function RegisterPage() {
  const router = useRouter();

  const [role, setRole] = useState<UserRole>("OWNER");

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await api<RegisterResponse>("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          name,
          phone,
          email,
          password,
          role,
        }),
      });

      alert("Account created successfully.");

      router.push("/login");
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong.");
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
            "linear-gradient(rgba(15,23,42,.8),rgba(15,23,42,.8)),url('/background.jpg')",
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
            Powerful tools for{" "}
            <span className="font-semibold text-white">
              Owners.
            </span>
          </p>

          <p className="text-xl text-slate-300">
            Perfect homes for{" "}
            <span className="font-semibold text-white">
              Tenants.
            </span>
          </p>
        </div>

        <div className="bg-slate-800/40 p-6 rounded-2xl backdrop-blur-md border border-white/10 max-w-lg">
          <div className="text-[#5b52f6] text-4xl font-serif leading-none mb-2">
            “
          </div>

          <p className="text-slate-200">
            A seamless connection between great
            properties and great people.
          </p>
        </div>
      </div>

      {/* Right Side */}
      <div className="flex-1 flex justify-center items-center p-8 bg-white">

        <div className="w-full max-w-md">

          <div className="mb-8">
            <h2 className="text-3xl font-bold">
              Create an account
            </h2>

            <p className="text-sm text-slate-500">
              Join RentERP today.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div>

              <label className="text-sm">
                I am signing up as
              </label>

              <div className="grid grid-cols-2 gap-4 mt-2">

                <button
                  type="button"
                  onClick={() => setRole("OWNER")}
                  className={`p-4 rounded-xl border transition ${
                    role === "OWNER"
                      ? "border-[#5b52f6] ring-1 ring-[#5b52f6]"
                      : "border-slate-200"
                  }`}
                >
                  <Home
                    className="mx-auto mb-2"
                    size={22}
                  />

                  Property Owner
                </button>

                <button
                  type="button"
                  onClick={() => setRole("TENANT")}
                  className={`p-4 rounded-xl border transition ${
                    role === "TENANT"
                      ? "border-[#5b52f6] ring-1 ring-[#5b52f6]"
                      : "border-slate-200"
                  }`}
                >
                  <Key
                    className="mx-auto mb-2"
                    size={22}
                  />

                  Tenant
                </button>

              </div>

            </div>

            <div>

              <label className="text-sm">
                Full Name
              </label>

              <input
                required
                value={name}
                onChange={(e) =>
                  setName(e.target.value)
                }
                className="w-full mt-1 border rounded-lg px-4 py-2.5"
              />

            </div>

            <div>

              <label className="text-sm">
                Phone Number
              </label>

              <input
                required
                value={phone}
                onChange={(e) =>
                  setPhone(e.target.value)
                }
                className="w-full mt-1 border rounded-lg px-4 py-2.5"
              />

            </div>

            <div>

              <label className="text-sm">
                Email
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                className="w-full mt-1 border rounded-lg px-4 py-2.5"
              />

            </div>

            <div className="grid grid-cols-2 gap-4">

              <div>

                <label className="text-sm">
                  Password
                </label>

                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) =>
                    setPassword(e.target.value)
                  }
                  className="w-full mt-1 border rounded-lg px-4 py-2.5"
                />

              </div>

              <div>

                <label className="text-sm">
                  Confirm Password
                </label>

                <input
                  type="password"
                  required
                  value={confirmPassword}
                  onChange={(e) =>
                    setConfirmPassword(e.target.value)
                  }
                  className="w-full mt-1 border rounded-lg px-4 py-2.5"
                />

              </div>

            </div>

            {error && (
              <div className="text-red-500 text-sm">
                {error}
              </div>
            )}

            <button
              disabled={loading}
              className="w-full bg-[#5b52f6] text-white py-3 rounded-lg disabled:opacity-50"
            >
              {loading
                ? "Creating Account..."
                : "Create Account"}
            </button>

          </form>

          <p className="mt-8 text-center text-sm text-slate-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-[#5b52f6]"
            >
              Sign in here
            </Link>
          </p>

        </div>

      </div>
    </div>
  );
}