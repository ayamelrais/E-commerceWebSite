import { IBrand } from "@/app/interface/brand.interface";
import Link from "next/link";
import Image from "next/image";
export default function BrandCard({ brand }: { brand: IBrand }) {
  return (
    <div
      key={brand._id}
      className="group relative rounded-2xl overflow-hidden bg-white border hover:shadow-lg transition"
    >
     <div className="group w-full h-48 p-6 overflow-hidden">
  <Image
    src={brand.image}
    alt={brand.name}
    className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-105"
    fill
    sizes="(max-width: 768px) 100vw, 20vw" 
  />
</div>
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition" />
      <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition">
        <h2 className="text-white text-lg font-semibold mb-3">{brand.name}</h2>
        <Link href={`/brands/${brand._id}`}>
          <button className="px-5 py-2 text-3xl bg-white text-green-700 rounded-full hover:bg-gray-300 transition">
            Brand details
          </button>
        </Link>
      </div>
    </div>
  );
}
