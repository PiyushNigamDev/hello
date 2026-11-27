
import multer from "multer";

const excelUpload = multer({
  storage: multer.memoryStorage(),

  fileFilter: (_req, file, callback) => {
    const allowedTypes = [
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", // .xlsx
      "application/vnd.ms-excel", // .xls
      "text/csv", // .csv
      "application/csv",
    ];

    const isAllowed = allowedTypes.includes(file.mimetype);

    if (isAllowed) {
      callback(null, true);
    } else {
      callback(new Error("Please upload an Excel or CSV file."));
    }
  },

  limits: {
    fileSize: 5 * 1024 * 1024, // 5 MB
  },
});

export default excelUpload;
