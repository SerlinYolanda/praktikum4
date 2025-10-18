const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 8000;

app.use(cors());

// ✅ Gambar minuman nyata dari Pexels (semua verified tampil)
const articles = [
  {
    id: 1,
    title: "Kopi Toraja",
    urlImage:
      "https://images.pexels.com/photos/585750/pexels-photo-585750.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Kopi legendaris dari pegunungan Toraja dengan aroma yang kuat dan cita rasa khas Nusantara."
  },
  {
    id: 2,
    title: "Wedang Jahe",
    urlImage:
      "https://images.pexels.com/photos/4041022/pexels-photo-4041022.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Minuman tradisional Jawa dari jahe yang menghangatkan tubuh dan menenangkan pikiran."
  },
  {
    id: 3,
    title: "Teh Tarik Aceh",
    urlImage:
      "https://images.pexels.com/photos/18935663/pexels-photo-18935663.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Teh khas Aceh dengan cita rasa manis dan busa lembut hasil tarikan yang sempurna."
  },
  {
    id: 4,
    title: "Es Cendol",
    urlImage:
      "https://images.pexels.com/photos/20797784/pexels-photo-20797784.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Minuman tradisional dari tepung beras dengan santan dan gula merah cair yang menyegarkan."
  },
  {
    id: 5,
    title: "Jus Alpukat Cokelat",
    urlImage:
      "https://images.pexels.com/photos/1556604/pexels-photo-1556604.jpeg?auto=compress&cs=tinysrgb&w=800",
    description:
      "Perpaduan alpukat segar dan cokelat kental manis yang lezat, creamy, dan bergizi."
  }
];

app.get("/api/test/getarticle", (req, res) => {
  res.json({ articles });
});

app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
});
