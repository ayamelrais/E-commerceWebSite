"use client";
import { useState } from "react";
import Link from "next/link";

export default function TrackOrder() {
  const [orderNumber, setOrderNumber] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (orderNumber && email) {
      setStatus("Processing"); 
    } else {
      setStatus(null);
    }
  };

 return (
  <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 px-4 py-10">
    <div className="max-w-3xl mx-auto bg-white p-8 sm:p-10 rounded-2xl shadow-xl space-y-8">
      
      <div className="flex items-center gap-3">
        <span className="bg-linear-to-r from-indigo-600 to-purple-600 text-white font-bold w-9 h-9 flex items-center justify-center rounded-lg shadow">
          S
        </span>
        <span className="text-2xl font-semibold text-indigo-700">
          Track Your Order
        </span>
      </div>

      <div className="space-y-2">
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          Enter your order information below to track your order status.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div className="flex flex-col">
          <label className="text-indigo-700 text-sm font-semibold mb-1">
            Order Number
          </label>
          <input
            type="text"
            placeholder="Enter your order number"
            value={orderNumber}
            onChange={(e) => setOrderNumber(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 
              focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            required
          />
        </div>

        <div className="flex flex-col">
          <label className="text-indigo-700 text-sm font-semibold mb-1">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-lg px-4 py-3 
              focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
            required
          />
        </div>

        <button
          type="submit"
          className="bg-linear-to-r from-indigo-600 to-purple-600 
            text-white py-3 rounded-lg hover:opacity-90 transition font-semibold shadow-md"
        >
          Track Order
        </button>
      </form>

      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-indigo-700">
          Order Status
        </h2>

        {status ? (
          <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
            Your order is currently:{" "}
            <strong className="text-purple-600">{status}</strong>.
          </p>
        ) : (
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Enter your order number and email above to track your order status.
          </p>
        )}
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-indigo-700">
          Need Help?
        </h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          If you&apos;re having trouble tracking your order, please contact our
          customer service team:{" "}
          <Link
            href="/Customer/Contact"
            className="text-purple-600 font-semibold hover:underline"
          >
            Contact Support
          </Link>
          .
        </p>
      </div>

    </div>
  </div>
);

}
