import Link from "next/link";

export default function Footer() {
return (
 <footer className="bg-linear-to-br from-green-100 via-white to-blue-50 border-t border-gray-300">
  <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-10">
    
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-3">
          <div className="bg-blue-700 text-white w-12 h-12 flex items-center justify-center rounded-xl shadow-md">
            <span className="text-xl font-bold">S</span>
          </div>
          <span className="text-xl font-bold bg-blue-700 bg-clip-text text-transparent tracking-tight">
            ShopMart
          </span>
        </div>
      </div>

      <p className="text-sm text-gray-700 leading-relaxed">
        Your one-stop destination for the latest technology, fashion, and lifestyle products. Quality guaranteed with fast shipping and excellent customer service.
      </p>

      <ul className="text-sm text-gray-700 space-y-4">
        <li className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink text-blue-700">
            <i className="fa-solid fa-location-dot text-sm"></i>
          </div>
          <span className="mt-1.5">123 Shop Street, October City, DC 12345</span>
        </li>
        <li className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink text-blue-700">
            <i className="fa-solid fa-phone text-sm"></i>
          </div>
          <span>(+20) 01093333333</span>
        </li>
        <li className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink text-blue-700">
            <i className="fa-regular fa-envelope text-sm"></i>
          </div>
          <span>support@shopmart.com</span>
        </li>
      </ul>
    </div>

  
    <div>
      <h4 className="text-sm font-bold mb-4 mt-4 text-blue-700">SHOP</h4>
      <ul className="space-y-2 text-sm text-gray-700">
        <li>
          <Link href="/Categories" className="hover:text-blue-800 transition">Electronics</Link>
        </li>
        <li>
          <Link href="/Categories" className="hover:text-blue-800 transition">Fashion</Link>
        </li>
        <li>
          <Link href="/Categories" className="hover:text-blue-800 transition">Home & Garden</Link>
        </li>
        <li>
          <Link href="/Categories" className="hover:text-blue-800 transition">Sports</Link>
        </li>
        <li>
          <Link href="/Categories" className="hover:text-blue-800 transition">Deals</Link>
        </li>
      </ul>
    </div>

   
    <div>
      <h4 className="text-sm font-bold mb-4 mt-4 text-blue-700">CUSTOMER SERVICE</h4>
      <ul className="space-y-2 text-sm text-gray-700">
        <li>
          <Link href="/Customer/Contact" className="hover:text-blue-800 transition">Contact Us</Link>
        </li>
        <li>
          <Link href="/Customer/Help" className="hover:text-blue-800 transition">Help Center</Link>
        </li>
        <li>
          <Link href="/Customer/Track" className="hover:text-blue-800 transition">Track Your Order</Link>
        </li>
        <li>
          <Link href="/POLICIES/ReturnsExchanges" className="hover:text-blue-800 transition">Returns & Exchanges</Link>
        </li>
        <li>
          <Link href="/Customer/SizeGuide" className="hover:text-blue-800 transition">Size Guide</Link>
        </li>
      </ul>
    </div>

   
    <div>
      <h4 className="text-sm font-bold mb-4 mt-4 text-blue-700">ABOUT</h4>
      <ul className="space-y-2 text-sm text-gray-700">
        <li>
          <Link href="/About/AboutShopMart" className="hover:text-blue-800 transition">About ShopMart</Link>
        </li>
        <li>
          <Link href="/About/AboutShopMart" className="hover:text-blue-800 transition">Careers</Link>
        </li>
        <li>
          <Link href="/About/AboutShopMart" className="hover:text-blue-800 transition">Press</Link>
        </li>
        <li>
          <Link href="/About/AboutShopMart" className="hover:text-blue-800 transition">Investor Relations</Link>
        </li>
        <li>
          <Link href="/About/AboutShopMart" className="hover:text-blue-800 transition">Sustainability</Link>
        </li>
      </ul>
    </div>

   
    <div>
      <h4 className="text-sm font-bold mb-4 mt-4 text-blue-700">POLICIES</h4>
      <ul className="space-y-2 text-sm text-gray-700">
        <li>
          <Link href="/POLICIES/PrivacyPolicy" className="hover:text-blue-800 transition">Privacy Policy</Link>
        </li>
        <li>
          <Link href="/POLICIES/PrivacyPolicy" className="hover:text-blue-800 transition">Terms of Service</Link>
        </li>
        <li>
          <Link href="/POLICIES/PrivacyPolicy" className="hover:text-blue-800 transition">Cookie Policy</Link>
        </li>
        <li>
          <Link href="/POLICIES/ShippingPolicy" className="hover:text-blue-800 transition">Shipping Policy</Link>
        </li>
        <li>
          <Link href="/POLICIES/ReturnsExchanges" className="hover:text-blue-800 transition">Return & Refund Policies</Link>
        </li>
      </ul>
    </div>
  </div>
</footer>

);

}