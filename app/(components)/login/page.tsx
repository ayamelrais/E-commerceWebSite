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

import { signIn } from "next-auth/react";
import { loginSchema } from "@/app/schema/login.schema";

type LoginFormData = {
  email: string;
  password: string;
};

export default function Login() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const form = useForm<LoginFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(loginSchema),
  });

  async function handleLogin(values: LoginFormData) {
    setLoading(true);
    const result = await signIn("credentials", {
      email: values.email,
      password: values.password,
      redirect: false,
      callbackUrl: "/",
    });

    if (result?.error) {
      toast.error("Invalid email or password");
    } else {
      toast.success("Logged in successfully");
      router.push(result?.url ?? "/");
    }
    setLoading(false);
  }

 return (
  <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-مهىثشق-to-br from-indigo-50 via-white to-purple-50 px-4 py-8">
    <div className="bg-white border border-gray-200 p-8 sm:p-10 rounded-2xl shadow-xl w-full max-w-md transition-transform duration-500 ease-in-out transform hover:scale-105">
      <h2 className="text-2xl sm:text-3xl font-bold mb-2 text-center text-black">
        Hello Again
      </h2>
      <p className="text-center text-gray-500 mb-6">
        Access your account to continue
      </p>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleLogin)}
          className="flex flex-col gap-4"
        >
        
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <i className="fa-regular fa-envelope absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <Input
                      type="email"
                      placeholder="Email address"
                      className="pl-10 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 ease-in-out transform hover:scale-105"
                      {...field}
                    />
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

        
          <FormField
            control={form.control}
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormControl>
                  <div className="relative">
                    <i className="fa-solid fa-lock absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                    <Input
                      type={showPassword ? "text" : "password"}
                      placeholder="Password"
                      className="pl-10 pr-10 focus:ring-2 focus:ring-blue-500 focus:outline-none transition-all duration-300 ease-in-out transform hover:scale-105"
                      {...field}
                    />
                    <span
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-400 hover:text-gray-600 transition-all duration-300"
                    >
                      <i
                        className={`fa-regular ${showPassword ? "fa-eye" : "fa-eye-slash"
                          }`}
                      />
                    </span>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

         
          <div className="flex justify-end -mt-2">
            <Link
              href="/forgot-password"
              className="text-sm text-gray-500 hover:text-blue-600 transition-all duration-300 ease-in-out"
            >
              Forgot password?
            </Link>
          </div>

          
          <Button
            type="submit"
            disabled={loading}
            className="w-full h-12 text-base font-semibold rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all duration-200 mt-2 transform hover:scale-105"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Signing in...
              </span>
            ) : (
              "Submit"
            )}
          </Button>
        </form>
      </Form>

      <p className="text-center text-gray-600 mt-4">
        Don`t have an account?{" "}
        <Link
          href="/register"
          className="text-blue-600 font-semibold hover:underline transition-all duration-300 ease-in-out"
        >
          Sign Up
        </Link>
      </p>
    </div>
  </div>
);

}
