import multer from "multer";

const upload = multer({
  storage: multer.memoryStorage(),
  fileFilter: (_req, file, callback) => {
    const allowedTypes = ["image/jpeg", "image/png", "image/webp", "image/gif"];
    callback(allowedTypes.includes(file.mimetype) ? null : new Error("Choose a JPEG, PNG, WebP, or GIF image."), allowedTypes.includes(file.mimetype));
  },
  limits: { fileSize: 2 * 1024 * 1024 },
});

export default upload;
