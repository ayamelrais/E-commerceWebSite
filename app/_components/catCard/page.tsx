import { ICat } from "@/app/interface/cat.interface";
import Link from "next/link";
import Image from "next/image";
export default function CatCard({ cat }: { cat: ICat }) {
  return (
    <div>
      <div className="group relative rounded-2xl overflow-hidden border bg-white hover:shadow-lg transition">
          <div className="group w-full h-48 p-6 overflow-hidden">
        <Image
          src={cat.image}
          alt={cat.name}
          className="object-contain w-full h-full transition-transform duration-300 group-hover:scale-105"
          fill
          sizes="(max-width: 768px) 100vw, 20vw" 
        />  
        </div>
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition" />
        <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition">
          <h2 className="text-white text-lg font-semibold mb-3">{cat.name}</h2>
          <Link href={`/Categories/${cat._id}`}>
            <button className="px-5 py-2 text-sm bg-white font-semibold text-green-900 rounded-4xl hover:bg-gray-200 transition">
              Category datials
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
