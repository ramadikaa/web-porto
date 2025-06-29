require("dotenv").config();
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { S3Client, PutObjectCommand, ListObjectsV2Command } = require("@aws-sdk/client-s3");

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL || "*" })); // Batasi origin CORS jika perlu
app.use(express.json());

if (!process.env.AWS_REGION || !process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY || !process.env.AWS_BUCKET_NAME) {
  console.error("❌ Konfigurasi AWS tidak lengkap! Periksa file .env");
  process.exit(1);
}

const s3 = new S3Client({
  region: process.env.AWS_REGION,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
});

const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB
});

app.post("/upload", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "❌ File tidak ditemukan" });
  }

  const fileName = `${Date.now()}-${req.file.originalname}`;
  const params = {
    Bucket: process.env.AWS_BUCKET_NAME,
    Key: fileName,
    Body: req.file.buffer,
    ContentType: req.file.mimetype,
  };

  try {
    await s3.send(new PutObjectCommand(params));
    const fileUrl = `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${fileName}`;
    
    res.json({ message: "✅ Upload berhasil!", url: fileUrl });
  } catch (err) {
    console.error("❌ Gagal mengunggah file:", err);
    res.status(500).json({ error: "Gagal mengunggah file ke S3", details: err.message });
  }
});

// **📌 2️⃣ API Ambil List File dari S3**
app.get("/files", async (req, res) => {
  try {
    const data = await s3.send(new ListObjectsV2Command({ Bucket: process.env.AWS_BUCKET_NAME }));

    // **Cek apakah ada file di S3**
    if (!data.Contents || data.Contents.length === 0) {
      return res.json({ message: "📂 Tidak ada file yang ditemukan di S3." });
    }

    const files = data.Contents.map((file) => ({
      id: file.Key,
      name: file.Key.split("-").slice(1).join("-"), // Menghilangkan timestamp di awal nama file
      credentialUrl: `https://${process.env.AWS_BUCKET_NAME}.s3.${process.env.AWS_REGION}.amazonaws.com/${file.Key}`,
    }));

    res.json(files);
  } catch (err) {
    console.error("❌ Gagal mengambil daftar file:", err);
    res.status(500).json({ error: "Gagal mengambil daftar file dari S3", details: err.message });
  }
});

// **📌 3️⃣ Jalankan Server**
const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`✅ Server berjalan di http://localhost:${PORT}`);
});