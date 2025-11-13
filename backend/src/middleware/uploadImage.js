import multer from 'multer';
import cloudinary from 'cloudinary';

// Multer configuración
const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024 // 5MB
  }
}).single("image"); // "image" es el nombre del campo del archivo

export const uploadToCloudinary = (req, res, next) => {
  const allowedMimes = [
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/gif",
    "image/webp"
  ];

  upload(req, res, async err => {
    try {
      // Error de Multer (tamaño, formato, etc.)
      if (err) {
        if (err.code === "LIMIT_FILE_SIZE") {
          return res.status(400).json({ message: ["Tamaño del archivo excedido"] });
        }
        return res.status(400).json({ message: [err.message] });
      }

      // ✅ Si NO viene archivo → permitir usar URL del body
      if (!req.file) {
        req.urlImage = req.body.image || null;
        return next();
      }

      // ✅ Validar tipo MIME
      if (!allowedMimes.includes(req.file.mimetype)) {
        return res
          .status(400)
          .json({ message: ["Tipo de archivo no permitido"] });
      }

      // ✅ Convertimos a Base64
      const base64Image = Buffer.from(req.file.buffer).toString("base64");
      const dataUri = `data:${req.file.mimetype};base64,${base64Image}`;

      // ✅ Subimos a Cloudinary
      const uploadResponse = await cloudinary.v2.uploader.upload(dataUri);

      // ✅ Guardamos la URL en req para usarla en el controller
      req.urlImage = uploadResponse.secure_url;

      next();
    } catch (error) {
      console.log("Error en uploadToCloudinary:", error);
      return res.status(500).json({
        message: ["Error al subir la imagen"]
      });
    }
  });
};
