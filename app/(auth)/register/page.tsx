"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { makeRequest } from "@/lib/request";
import ThreeDots from "@/components/Shared/ThreeDots";
import LinkComponent from "@/components/Shared/LinkComponent";
import Toast from "@/components/Shared/Toast";
import React from "react";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface RegisterFormData {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const CreateAccount: React.FC = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<RegisterFormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [errors, setErrors] = useState<
    Partial<Record<keyof RegisterFormData, boolean>>
  >({});
  const [loading, setLoading] = useState<boolean>(false);
  const [toast, setToast] = useState<{
    msg: string;
    severity: "success" | "error";
  }>({ msg: "", severity: "success" });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof RegisterFormData]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<Record<keyof RegisterFormData, boolean>> = {};
    let isValid = true;

    if (!formData.name.trim()) {
      newErrors.name = true;
      isValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = true;
      isValid = false;
    }
    if (!formData.password) {
      newErrors.password = true;
      isValid = false;
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = true;
      isValid = false;
    }
    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = true;
      isValid = false;
      setToast({ msg: "Passwords do not match", severity: "error" });
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleRegister = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    setToast({ msg: "", severity: "success" });

    try {
      const { data, error } = await makeRequest<{ message?: string }>(
        "/register",
        {
          name: formData.name,
          email: formData.email,
          password: formData.password,
        },
        {},
        false,
      );

      if (error) {
        setToast({ msg: error, severity: "error" });
      } else {
        setToast({
          msg: "Account created successfully! Redirecting...",
          severity: "success",
        });
        setTimeout(() => {
          router.push("/login");
        }, 1500);
      }
    } catch (err) {
      console.error("Registration error:", err);
      setToast({ msg: "An unexpected error occurred.", severity: "error" });
    } finally {
      setLoading(false);
    }
  };

  const logoText = process.env.NEXT_PUBLIC_TYPO;
  const logoImage = process.env.NEXT_PUBLIC_LOGOLINK;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navigation />
      <main className="flex-1">
        <section className="container mx-auto max-w-7xl px-4 py-20">
          <div className="mx-auto max-w-md">
            {toast.msg && (
              <Toast
                msg={toast.msg}
                setMsg={() => setToast({ ...toast, msg: "" })}
                severity={toast.severity}
              />
            )}

            <Card className="p-6">
              <CardHeader>
                {logoText ? (
                  <h1 className="text-2xl font-semibold text-center">
                    {logoText}
                  </h1>
                ) : (
                  logoImage && (
                    <div className="flex justify-center">
                      <Image
                        src={logoImage}
                        width={100}
                        height={100}
                        alt="logo"
                      />
                    </div>
                  )
                )}
                <CardTitle className="mt-4 text-center">
                  Create your account
                </CardTitle>
                <CardDescription className="text-center">
                  Enter your details to get started
                </CardDescription>
              </CardHeader>

              <form
                onSubmit={handleRegister}
                className="mt-6 flex flex-col gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  className={`w-full rounded-md border px-3 py-2 bg-transparent text-foreground ${errors.name ? "border-red-500" : "border-border"}`}
                  value={formData.name}
                  onChange={handleInputChange}
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  className={`w-full rounded-md border px-3 py-2 bg-transparent text-foreground ${errors.email ? "border-red-500" : "border-border"}`}
                  value={formData.email}
                  onChange={handleInputChange}
                />

                <input
                  type="password"
                  name="password"
                  placeholder="Password"
                  className={`w-full rounded-md border px-3 py-2 bg-transparent text-foreground ${errors.password ? "border-red-500" : "border-border"}`}
                  value={formData.password}
                  onChange={handleInputChange}
                />

                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  className={`w-full rounded-md border px-3 py-2 bg-transparent text-foreground ${errors.confirmPassword ? "border-red-500" : "border-border"}`}
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                />

                <Button type="submit" className="w-full">
                  {!loading ? "Create account" : <ThreeDots />}
                </Button>

                <div className="text-center text-sm text-muted-foreground">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="font-semibold text-primary hover:underline">
                    Log In
                  </Link>
                </div>
              </form>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default CreateAccount;
