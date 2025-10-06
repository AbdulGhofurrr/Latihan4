// server.js
const express = require("express");
const app = express();
const port = 8001;

app.listen(port, () => {
  console.log(`Server berjalan di http://localhost:${port}`);
});

const articles = [
  {
    id: 1,
    title: "Belajar Express.js untuk Pemula",
    urlimage: "https://images.unsplash.com/photo-1592609931095-54a2168ae893",
    description: "Express.js adalah salah satu framework Node.js yang ringan dan fleksibel untuk membangun aplikasi web maupun API. Dengan sintaks yang sederhana, developer dapat membuat server dengan cepat.",
    author: "Raden Walangsungsang"
  },
  {
    id: 2,
    title: "Membuat API dengan Node.js",
    urlimage: "https://miro.medium.com/v2/1*00n4m1nvItiTF7GsLb40kA.jpeg",
    description: "Untuk membuat API sederhana dengan Node.js dan Express, langkah pertama adalah memastikan Node.js sudah terpasang di komputer. Selanjutnya, inisialisasi project dengan npm init.",
    author: "Empu Gandring"
  },
  {
    id: 3,
    title: "Noteworthy technology acquisitions 2021",
    urlimage: "https://flowbite.com/docs/images/blog/image-4.jpg",
    description: "Here are the biggest enterprise technology acquisitions of 2021 so far, in reverse chronological order.",
    author: "Horizontal card"
  },
  {
    id: 4,
    title: "Apple Watch Series 7 GPS, Aluminium Case, Starlight Sport",
    urlimage: "https://flowbite.com/docs/images/products/apple-watch.png",
    description: "Use this card for your e-commerce websites and show information about the products and enable actions such as adding a review and adding the product to the cart.",
    author: "E-commerce card"
  }
];

// Endpoint GET /api/test/getarticle
app.get("/api/test/getarticle", (req, res) => {
  res.json({
    status: "success",
    data: articles
  });
});
