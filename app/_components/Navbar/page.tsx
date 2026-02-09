"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useSession, signOut } from "next-auth/react";
import { getCart } from "@/app/Api/cart.api";

export default function Navbar() {
  const { data: session, status } = useSession();
  const path = usePathname();
  const [hasLocalUser, setHasLocalUser] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const getStoredToken = () => {
    if (typeof window === "undefined") return undefined;
    return (
      localStorage.getItem("token") ??
      localStorage.getItem("userToken") ??
      undefined
    );
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const check = () => setHasLocalUser(!!localStorage.getItem("user"));
    check();
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === "user" || e.key === null) check();
    };
    window.addEventListener("storage", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    const fetchCartCount = async () => {
      if (status === "loading") return;

      const token = session?.user?.token ?? getStoredToken();
      if (!token) {
        setCartCount(0);
        return;
      }

      try {
        const cart = await getCart(token);
        if (cart?.products) {
          const count = cart.products.reduce((sum, item) => sum + item.count, 0);
          setCartCount(count);
        } else {
          setCartCount(0);
        }
      } catch {
        setCartCount(0);
      }
    };

    fetchCartCount();

    const interval = setInterval(fetchCartCount, 30000);
    return () => clearInterval(interval);
  }, [session?.user?.token, status, path]);

  const isLoggedIn = !!(session?.user || hasLocalUser);

  const isActive = (route: string) => {
    if (route === "/") return path === "/";
    return path.startsWith(route);
  };

  const handleLogout = () => {
    const prefixes = ["user", "auth", "token", "favorite"];

    Object.keys(localStorage).forEach((key) => {
      if (prefixes.some((prefix) => key.startsWith(prefix))) {
        localStorage.removeItem(key);
      }
    });
    setHasLocalUser(false);
    setCartCount(0);
    signOut({ callbackUrl: "/" });
  };

  const navLinks = [
    { href: "/Products", label: "Products" },
    { href: "/brands", label: "Brands" },
    { href: "/Categories", label: "Categories" },
  ];

  return (
    <nav
  className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
    scrolled
      ? "bg-indigo-50 shadow-md border-b border-indigo-100"
      : "bg-indigo-50/80 backdrop-blur-lg border-b border-indigo-100"
  }`}
>
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="flex items-center justify-between h-16">


      <Link href="/" className="flex items-center gap-3 group shrink-0">
        <div className="bg-linear-to-br from-indigo-600 to-purple-600 text-white w-11 h-11 flex items-center justify-center rounded-xl shadow-md group-hover:scale-105 transition">
          <span className="text-xl font-bold">S</span>
        </div>
        <span className="text-3xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent hidden sm:block">
          ShopMart
        </span>
      </Link>


      <div className="hidden lg:flex items-center gap-2 bg-white/70 backdrop-blur rounded-full p-1 border border-indigo-100 shadow-sm">
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={`flex items-center gap-2 px-5 py-2 rounded-full text-sm font-medium transition-all duration-200
              ${
                isActive(link.href)
                  ? "bg-indigo-600 text-white shadow-md scale-105"
                  : "text-indigo-700 hover:bg-indigo-100 hover:scale-105"
              }`}
          >
            {link.label}
          </Link>
        ))}
      </div>


      <div className="flex items-center gap-2.5">

        {isLoggedIn && (
          <div className="flex items-center gap-2">

            <Link
              href="/Favorite"
              className={`w-11 h-11 rounded-full flex items-center justify-center transition
                ${
                  isActive("/Favorite")
                    ? "bg-rose-100 text-rose-600"
                    : "text-indigo-600 hover:bg-rose-50 hover:text-rose-600"
                }`}
            >
              <i className="fa-solid fa-heart text-lg" />
            </Link>


            <Link
              href="/Cart"
              className={`relative w-11 h-11 rounded-full flex items-center justify-center transition
                ${
                  isActive("/Cart")
                    ? "bg-indigo-600 text-white"
                    : "text-indigo-600 hover:bg-indigo-100"
                }`}
            >
              <i className="fa-solid fa-shopping-cart text-lg" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-[10px] font-bold rounded-full min-w-4.5 px-1 border-2 border-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </Link>
          </div>
        )}

      
        <div className="dropdown dropdown-end">
          <div
            tabIndex={0}
            className={`w-11 h-11 rounded-full flex items-center justify-center cursor-pointer transition
              ${
                isLoggedIn
                  ? "bg-linear-to-br from-indigo-600 to-purple-600 text-white"
                  : "bg-indigo-100 text-indigo-700 hover:bg-indigo-200"
              }`}
          >
            <i className="fa-solid fa-user text-lg" />
          </div>

          <ul className="dropdown-content menu p-2 shadow-xl bg-white rounded-xl w-56 mt-3 border border-indigo-100">
            {isLoggedIn ? (
              <>
                <li className="px-3 py-2 border-b border-gray-100 text-xs font-semibold text-gray-500">
                  {session?.user?.name || "My Account"}
                </li>

                <li>
                  <Link href="/orders" className="flex gap-3 px-3 py-2.5 rounded-lg hover:bg-indigo-50">
                    <i className="fa-solid fa-box w-4" /> My Orders
                  </Link>
                </li>

                <li>
                  <Link href="/change-password" className="flex gap-3 px-3 py-2.5 rounded-lg hover:bg-indigo-50">
                    <i className="fa-solid fa-key w-4" /> Change Password
                  </Link>
                </li>

                <li className="border-t mt-1 pt-1">
                  <button
                    onClick={handleLogout}
                    className="flex w-full gap-3 px-3 py-2.5 rounded-lg text-rose-600 hover:bg-rose-50"
                  >
                    <i className="fa-solid fa-arrow-right-from-bracket w-4" />
                    Sign Out
                  </button>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link href="/login" className="flex gap-3 px-3 py-2.5 rounded-lg hover:bg-indigo-50">
                    <i className="fa-solid fa-arrow-right-to-bracket w-4" /> Login
                  </Link>
                </li>
                <li>
                  <Link href="/register" className="flex gap-3 px-3 py-2.5 rounded-lg hover:bg-indigo-50">
                    <i className="fa-solid fa-user-plus w-4" /> Register
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>

      
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden w-11 h-11 rounded-full flex items-center justify-center text-indigo-700 hover:bg-indigo-100"
        >
          <i className={`fa-solid ${mobileMenuOpen ? "fa-xmark" : "fa-bars"} text-lg`} />
        </button>
      </div>
    </div>
  </div>
</nav>

  );
}
