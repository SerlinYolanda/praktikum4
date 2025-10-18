"use client";
import { useEffect, useState } from "react";
import ArticleCard from "./components/ArticleCard";

export default function ArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    fetch("http://localhost:8000/api/test/getarticle")
      .then((res) => res.json())
      .then((data) => setArticles(data.articles));
  }, []);

  const filteredArticles = articles.filter((article) =>
    article.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-cyan-100 to-teal-100 p-10">
      <h1 className="text-4xl font-extrabold text-center text-teal-800 mb-10 drop-shadow-sm">
        ☕ Minuman Khas Nusantara
      </h1>

      {/* 🔍 Search */}
      <div className="flex justify-center mb-8">
        <input
          type="text"
          placeholder="Cari minuman..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="px-4 py-2 rounded-lg border border-teal-300 focus:outline-none focus:ring-2 focus:ring-teal-400 w-64"
        />
      </div>

      {/* 🧁 Cards Grid */}
      <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {filteredArticles.length > 0 ? (
          filteredArticles.map((article) => (
            <ArticleCard
              key={article.id}
              title={article.title}
              urlImage={article.urlImage}
              description={article.description}
            />
          ))
        ) : (
          <p className="text-center text-gray-500 col-span-full">
            Tidak ada minuman yang cocok.
          </p>
        )}
      </div>

      <footer className="text-center text-sm text-gray-500 mt-16">
        © 2025 Praktikum 4 – Next.js & Express | Cita rasa Indonesia 🇮🇩
      </footer>
    </div>
  );
}
