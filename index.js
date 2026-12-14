const express = require("express");
const logger = require("./middlewares/logger");
const taskRoutes = require("./routes/taskRoutes");
const developers = require("./data/developers");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(logger);

// Ana karşılama endpoint'i
app.get("/", (req, res) => {
  res.json({
    project: "SYC Games Görev Yönetim API",
    status: "Aktif",
    endpoints: ["/tasks","/developers"],
  });
});

// Oyun stüdyosu ekibini listeleme endpoint'i
app.get("/developers", (req, res) => {
  res.status(200).json({
    success: true,
    count: developers.length,
    data: developers,
  });
});

// Görev CRUD yönlendirmeleri
app.use("/tasks", taskRoutes);

// Sunucuyu başlatma
app.listen(PORT, () => {
  console.log(`Sunucu http://localhost:${PORT} adresinde çalışıyor...`);
});