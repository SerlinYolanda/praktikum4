"use client";
import Image from "next/image";
import { motion } from "framer-motion";

export default function ArticleCard({ title, urlImage, description, category }) {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-amber-100"
      whileHover={{ scale: 1.03 }}
    >
      {/* ✅ Gambar eksternal dijamin muncul dengan unoptimized={true} */}
      <div className="relative w-full h-48">
        <Image
          src={urlImage}
          alt={title}
          fill
          unoptimized={true} // ✅ Matikan optimisasi domain
          className="object-cover"
          sizes="(max-width: 768px) 100vw,
                 (max-width: 1200px) 50vw,
                 33vw"
        />
      </div>

      <div className="p-4">
        <h2 className="text-lg font-bold mb-1 text-gray-800">{title}</h2>
        <p className="text-sm text-gray-500 italic mb-2">Kategori: {category}</p>
        <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}
