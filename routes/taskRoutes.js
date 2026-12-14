const express = require("express");
const fs = require("fs");
const path = require("path");
const router = express.Router();
const developers = require("../data/developers");

const tasksFilePath = path.join(__dirname, "../data/tasks.json");

const readTasks = () => {
  const rawData = fs.readFileSync(tasksFilePath, "utf-8");
  return JSON.parse(rawData);
};

const writeTasks = (tasks) => {
  fs.writeFileSync(tasksFilePath, JSON.stringify(tasks, null, 2), "utf-8");
};

// 1. TÜM GÖREVLERİ LİSTELEME VE FİLTRELEME (GET /tasks?status=...&priority=...&developer=...)
router.get("/", (req, res) => {
  let tasks = readTasks();
  const { status, priority, developer } = req.query;

  if (status) {
    tasks = tasks.filter(
      (t) => t.status.toLowerCase() === status.toLowerCase()
    );
  }

  if (priority) {
    tasks = tasks.filter(
      (t) => t.priority.toLowerCase() === priority.toLowerCase()
    );
  }

  if (developer) {
    tasks = tasks.filter((t) =>
      t.developer.toLowerCase().includes(developer.toLowerCase())
    );
  }

  res.status(200).json({
    success: true,
    count: tasks.length,
    data: tasks,
  });
});

// ANAHTAR KELİME İLE ARAMA (GET /tasks/search?keyword=...)
router.get("/search", (req, res) => {
  const { keyword } = req.query;

  if (!keyword) {
    return res.status(400).json({
      success: false,
      message: "Arama yapmak için 'keyword' parametresi girmelisiniz. Örn: /tasks/search?keyword=Boss",
    });
  }

  const tasks = readTasks();
  const results = tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(keyword.toLowerCase()) ||
      t.description.toLowerCase().includes(keyword.toLowerCase())
  );

  res.status(200).json({
    success: true,
    keyword,
    count: results.length,
    data: results,
  });
});

// STÜDYO RAPORLAMA SERVİSİ (GET /tasks/reports/summary)
router.get("/reports/summary", (req, res) => {
  const tasks = readTasks();

  const summary = {
    studio: "SYC Games",
    totalTasks: tasks.length,
    completedTasks: tasks.filter((t) => t.status === "completed").length,
    inProgressTasks: tasks.filter((t) => t.status === "in-progress").length,
    pendingTasks: tasks.filter((t) => t.status === "pending").length,
    highPriorityTasks: tasks.filter((t) => t.priority === "high").length,
  };

  res.status(200).json({
    success: true,
    data: summary,
  });
});

// 2. BELİRLİ BİR GÖREVİN DETAYI (GET /tasks/:id)
router.get("/:id", (req, res) => {
  const tasks = readTasks();
  const taskId = parseInt(req.params.id);
  const task = tasks.find((t) => t.id === taskId);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: `ID'si ${taskId} olan oyun geliştirme görevi bulunamadı.`,
    });
  }

  res.status(200).json({
    success: true,
    data: task,
  });
});

// 3. YENİ GÖREV EKLEME (POST /tasks)
router.post("/", (req, res) => {
  const { title, description, status, priority, developer } = req.body;

  if (!title || !developer) {
    return res.status(400).json({
      success: false,
      message: "Görev başlığı (title) ve sorumlu kişi (developer) zorunludur.",
    });
  }

  const developerExists = developers.some(
    (dev) => dev.name.toLowerCase() === developer.toLowerCase()
  );

  if (!developerExists) {
    return res.status(400).json({
      success: false,
      message: `'${developer}' adlı bir geliştirici stüdyoda kayıtlı değil. Mevcut ekibi görmek için GET /developers adresini kullanın.`,
    });
  }

  const tasks = readTasks();

  const newTask = {
    id: tasks.length > 0 ? tasks[tasks.length - 1].id + 1 : 1,
    title,
    description: description || "Açıklama eklenmedi.",
    status: status || "pending",
    priority: priority || "medium",
    developer,
    createdAt: new Date().toISOString(),
  };

  tasks.push(newTask);
  writeTasks(tasks);

  res.status(201).json({
    success: true,
    message: "Yeni oyun geliştirme görevi kalıcı olarak oluşturuldu.",
    data: newTask,
  });
});

// 4. GÖREV GÜNCELLEME (PUT /tasks/:id)
router.patch("/:id", (req, res) => {
  const tasks = readTasks();
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `ID'si ${taskId} olan görev bulunamadı.`,
    });
  }

  const { title, description, status, priority, developer } = req.body;

  tasks[taskIndex] = {
    ...tasks[taskIndex],
    title: title || tasks[taskIndex].title,
    description: description || tasks[taskIndex].description,
    status: status || tasks[taskIndex].status,
    priority: priority || tasks[taskIndex].priority,
    developer: developer || tasks[taskIndex].developer,
  };

  writeTasks(tasks);

  res.status(200).json({
    success: true,
    message: "Görev başarıyla güncellendi ve kaydedildi.",
    data: tasks[taskIndex],
  });
});

// 5. GÖREV SİLME (DELETE /tasks/:id)
router.delete("/:id", (req, res) => {
  const tasks = readTasks();
  const taskId = parseInt(req.params.id);
  const taskIndex = tasks.findIndex((t) => t.id === taskId);

  if (taskIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `ID'si ${taskId} olan görev bulunamadı.`,
    });
  }

  const deletedTask = tasks.splice(taskIndex, 1);
  writeTasks(tasks);

  res.status(200).json({
    success: true,
    message: "Görev sistemden kalıcı olarak silindi.",
    data: deletedTask[0],
  });
});

module.exports = router;
