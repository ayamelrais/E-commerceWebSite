import Link from "next/link";

export default function HelpCenter() {
 return (
  <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-purple-50 px-4 py-10">
    <div className="max-w-4xl mx-auto bg-white p-8 sm:p-10 rounded-2xl shadow-xl space-y-8">
      
      <div className="flex items-center gap-3">
        <span className="bg-linear-to-r from-indigo-600 to-purple-600 text-white font-bold w-9 h-9 flex items-center justify-center rounded-lg shadow">
          S
        </span>
        <span className="text-2xl font-semibold text-indigo-700">
          Help Center
        </span>
      </div>

      <div className="space-y-4">
        <h1 className="text-3xl font-bold bg-linear-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
          Welcome to the Help Center
        </h1>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          Here you can find answers to common questions about Orders & Shipping,
          Returns & Exchanges, Payment Methods. Browse the sections below to find
          the information you need or contact our support team for further
          assistance.
        </p>
      </div>

      <div className="space-y-4">
        <h2 className="text-2xl font-semibold text-indigo-700">
          Help Topics
        </h2>

        <ul className="list-disc list-inside text-gray-700 text-sm sm:text-base space-y-2">
          <li>
            <strong className="text-indigo-600">Orders & Tracking:</strong>{" "}
            Learn how to track your orders and manage your purchases.{" "}
            <Link
              href="/Customer/Track"
              className="text-purple-600 font-semibold hover:underline"
            >
              Track Your Order
            </Link>
          </li>

          <li>
            <strong className="text-indigo-600">Returns & Exchanges:</strong>{" "}
            Understand our return policy and how to exchange items.{" "}
            <Link
              href="/POLICIES/ReturnsExchanges"
              className="text-purple-600 font-semibold hover:underline"
            >
              Returns & Exchanges
            </Link>
          </li>

          <li>
            <strong className="text-indigo-600">Shipping Information:</strong>{" "}
            Details about shipping methods, delivery times, and costs.{" "}
            <Link
              href="/POLICIES/ShippingPolicy"
              className="text-purple-600 font-semibold hover:underline"
            >
              Shipping Policy
            </Link>
          </li>

          <li>
            <strong className="text-indigo-600">Payment & Billing:</strong>{" "}
            Information on payment methods, invoices, and refunds.
          </li>

          <li>
            <strong className="text-indigo-600">Account Management:</strong>{" "}
            Help with creating, logging in, or updating your account.
          </li>

          <li>
            <strong className="text-indigo-600">Contact Support:</strong>{" "}
            If you can’t find an answer, reach our support team directly.{" "}
            <Link
              href="/Customer/Contact"
              className="text-purple-600 font-semibold hover:underline"
            >
              Contact Us
            </Link>
          </li>
        </ul>
      </div>

      <div className="space-y-2">
        <h2 className="text-2xl font-semibold text-indigo-700">
          Need More Help?
        </h2>
        <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
          Our support team is here to help. You can email us at{" "}
          <Link
            href="mailto:support@shopmart.com"
            className="text-purple-600 font-semibold hover:underline"
          >
            support@shopmart.com
          </Link>{" "}
          or call us at (+20) 01093333333.
        </p>
      </div>

    </div>
  </div>
);

}
