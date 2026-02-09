"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";

import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "@/components/ui/form";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { registerSchema } from "@/app/schema/register.schema";
import axios from "axios";

type RegisterFormData = {
  name: string;
  email: string;
  phone: string;
  password: string;
  rePassword: string;
};

export default function Register() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showRePassword, setShowRePassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm<RegisterFormData>({
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(registerSchema),
  });

  const handleRegister = async (values: RegisterFormData) => {
    setLoading(true);
    try {
      const response = await axios.post(
        "https://ecommerce.routemisr.com/api/v1/auth/signup",
        values
      );
      if (response.data?.message === "success") {
        toast.success("Account created successfully! Taking you to the login page...");
        form.reset();
        router.push("/login");
      }
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        toast.error(error.response?.data?.message || "Oops! Registration failed");
      } else {
        toast.error("Oops! Registration failed");
      }
    } finally {
      setLoading(false);
    }
  };

return (
  <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-مهىثشق-to-br from-indigo-50 via-white to-purple-50 px-4 py-8">
    <div className="bg-white border border-gray-200 p-8 sm:p-10 rounded-2xl shadow-xl w-full max-w-md transform hover:scale-105 transition-all duration-500 ease-in-out">
      
      <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center text-black">
        Sign Up
      </h2>
      <p className="text-center text-gray-500 mb-6">
        Create an account and start your shopping journey
      </p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleRegister)}
          className="flex flex-col gap-4"
        >
          {/* Full Name Input */}
          <FormField
            control={form.control}
            name="name"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Input
                      placeholder="Full Name"
                      className="pl-10 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all duration-300 ease-in-out transform hover:scale-105"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Email Input */}
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Input
                      type="email"
                      placeholder="Email address"
                      className="pl-10 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all duration-300 ease-in-out transform hover:scale-105"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Phone Number Input */}
          <FormField
            control={form.control}
            name="phone"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Input
                      type="tel"
                      placeholder="Phone number"
                      className="pl-10 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all duration-300 ease-in-out transform hover:scale-105"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Password Input */}
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      className="pl-10 pr-10 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all duration-300 ease-in-out transform hover:scale-105"
                      {...field}
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600 transition"
                    >
                      <i
                        className={`fa-regular ${showPassword ? "fa-eye" : "fa-eye-slash"}`}
                      />
                    </span>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Confirm Password Input */}
          <FormField
            control={form.control}
            name="rePassword"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <Input
                      type={showRePassword ? "text" : "password"}
                      placeholder="Confirm Password"
                      className="pl-10 pr-10 focus:ring-2 focus:ring-indigo-500 focus:outline-none transition-all duration-300 ease-in-out transform hover:scale-105"
                      {...field}
                    />
                    <span
                      onClick={() => setShowRePassword(!showRePassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600 transition"
                    >
                      <i
                        className={`fa-regular ${showRePassword ? "fa-eye" : "fa-eye-slash"}`}
                      />
                    </span>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          {/* Sign Up Button */}
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 text-base font-semibold rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all duration-200 mt-2 transform hover:scale-105"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Registering your account...
              </span>
            ) : (
              "Sign Up"
            )}
          </Button>
        </form>
      </Form>

      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-gray-200" />
        </div>
        <div className="relative flex justify-center text-sm">
          {/* Optional text divider */}
        </div>
      </div>

      <p className="text-center text-gray-600">
        Do you already have an account?{" "}
        <Link
          href="/login"
          className="text-blue-600 font-semibold hover:underline transition-all duration-300 ease-in-out"
        >
          Sign In
        </Link>
      </p>
    </div>
  </div>
);

}
