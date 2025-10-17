import express from "express";
const app = express();
const PORT = 3000;

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="id">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>MoodMirror</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="bg-gray-900 text-white min-h-screen overflow-x-hidden">
      <script src="/script.js" type="module"></script>
    </body>
    </html>
  `);
});

app.listen(PORT, () => console.log(`✅ Server jalan di http://localhost:${PORT}`));
