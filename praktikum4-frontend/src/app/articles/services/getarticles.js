export async function getArticles() {
  const res = await fetch("http://localhost:8000/api/test/getarticle", {
    cache: "no-store", // 🔥 mematikan cache agar selalu fetch ulang
  });
  if (!res.ok) {
    throw new Error("Gagal mengambil data artikel");
  }
  const data = await res.json();
  return data.articles;
}
