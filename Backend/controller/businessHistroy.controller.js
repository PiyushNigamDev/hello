
import mongoose from "mongoose";
import { randomUUID } from "crypto";
import * as XLSX from "xlsx";
import User from "../model/User.js"
import BusinessHistory from "../model/businessHistory.js";
import ImportedBusinessHistory from "../model/importedBusinessHistory.js";
import BusinessImportBatch from "../model/businessImportBatch.js";
// CREATE BUSINESS HISTORY
export const createBusinessHistory = async (req, res) => {
  try {
    const {
      associateID,
      businessAmount,
      businessValue,
      businessDate,
      businessStatus,
      businessSource,
      businessCategory,
      creditDate,
    } = req.body;

    if (
      !associateID ||
      businessAmount === undefined ||
      businessValue === undefined ||
      !businessDate ||
      !businessCategory ||
      !req.employee?.id
    ) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields.",
      });
    }

    const businessHistory = await BusinessHistory.create({
      associateID,
      businessAmount,
      businessValue,
      businessDate,
      businessStatus,
      businessSource: businessSource || "manual",
      businessCategory,
      createdBy: req.employee.id,
      creditDate,
    });

    return res.status(201).json({
      success: true,
      message: "Business history created successfully.",
      data: businessHistory,
    });
  } catch (error) {
    console.error("Create Business History Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET ALL BUSINESS HISTORY
export const getAllBusinessHistory = async (req, res) => {
  try {
    const [businessHistory, importedBusinessHistory] = await Promise.all([
      BusinessHistory.find()
        .populate("associateID")
        .populate("createdBy", "empName empCode")
        .sort({ createdAt: -1 })
        .lean(),
      ImportedBusinessHistory.find()
        .sort({ createdAt: -1 })
        .lean(),
    ]);

    const importedAssociateIDs = [
      ...new Set(
        importedBusinessHistory
          .map((record) => String(record.associateID || "").trim().toUpperCase())
          .filter(Boolean)
      ),
    ];
    const importedAssociates = await User.find({
      referralID: { $in: importedAssociateIDs },
    })
      .select("referralID name referredBy")
      .lean();
    const associatesByReferralID = new Map(
      importedAssociates.map((associate) => [
        associate.referralID.toUpperCase(),
        associate,
      ])
    );

    const normalizedImportedBusinessHistory = importedBusinessHistory.map((record) => {
      const referralID = String(record.associateID || "").trim().toUpperCase();
      return {
        ...record,
        associateID:
          associatesByReferralID.get(referralID) || {
            id: referralID,
            referralID,
            name: "Associate not found",
          },
      };
    });

    const records = [...businessHistory, ...normalizedImportedBusinessHistory]
      .map((record) => ({ ...record, id: record.id || String(record._id) }))
      .sort((a, b) => new Date(b.createdAt || b.businessDate) - new Date(a.createdAt || a.businessDate));

    return res.status(200).json({
      success: true,
      count: records.length,
      data: records,
    });
  } catch (error) {
    console.error("Get Business History Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// GET BUSINESS HISTORY BY CUSTOM ID (BH00001)
export const getBusinessHistoryById = async (req, res) => {
  try {
    const businessHistory = await BusinessHistory.findOne({
      id: req.params.id,
    })
      .populate("associateID")
      .populate("createdBy", "empName empCode");

    if (!businessHistory) {
      return res.status(404).json({
        success: false,
        message: "Business history not found.",
      });
    }

    return res.status(200).json({
      success: true,
      data: businessHistory,
    });
  } catch (error) {
    console.error("Get Business History Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};


// UPDATE BUSINESS HISTORY
export const updateBusinessHistory = async (req, res) => {
  try {
    const allowedFields = [
      "associateID",
      "businessAmount",
      "businessValue",
      "businessDate",
      "businessStatus",
      "businessSource",
      "businessCategory",
      "creditDate",
    ];

    const updateData = {};

    allowedFields.forEach((field) => {
      if (req.body[field] !== undefined) {
        updateData[field] = req.body[field];
      }
    });

    updateData.updateDate = new Date();

    const businessHistory = await BusinessHistory.findOneAndUpdate(
      { id: req.params.id },
      { $set: updateData },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!businessHistory) {
      return res.status(404).json({
        success: false,
        message: "Business history not found.",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Business history updated successfully.",
      data: businessHistory,
    });
  } catch (error) {
    console.error("Update Business History Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};













// export const ImportBusinessHistory = async (req, res) => {
//   let importBatchID = null;

//   try {
//     // 1. Check Excel file
//     if (!req.file) {
//       return res.status(400).json({
//         success: false,
//         message: "Please upload an Excel file.",
//       });
//     }

//     // 2. Get category and source from import form
//     const { businessCategory } = req.body;

//     const allowedCategories = [
//       "VNEX Herbal",
//       "VNEX Mart",
//       "VNEX Travels",
//       "Bandhan",
//       "Beema Bazaar",
//     ];

//     if (!allowedCategories.includes(businessCategory)) {
//       return res.status(400).json({
//         success: false,
//         message: "Invalid business category.",
//       });
//     }

//     // 3. Read Excel file
//     const workbook = XLSX.read(req.file.buffer, {
//       type: "buffer",
//       cellDates: true,
//     });

//     const sheetName = workbook.SheetNames[0];

//     if (!sheetName) {
//       return res.status(400).json({
//         success: false,
//         message: "Excel sheet is empty.",
//       });
//     }

//     const worksheet = workbook.Sheets[sheetName];

//     const sheetRows = XLSX.utils.sheet_to_json(worksheet, {
//       header: 1,
//       defval: "",
//       raw: true,
//       blankrows: false,
//     });

//     if (!sheetRows.length) {
//       return res.status(400).json({
//         success: false,
//         message: "No records found in Excel file.",
//       });
//     }

//     // 4. Validate Excel columns
//     const normalizeHeader = (value) =>
//       String(value || "").replace(/\uFEFF/g, "").trim().toLowerCase().replace(/[^a-z0-9]/g, "");
//     const requiredColumns = [
//       "Associate ID",
//       "Business Category",
//       "Business Amount",
//       "Business Value",
//       "Business Date",
//     ];
//     const headerAliases = {
//       "Associate ID": ["associateid", "associatecode", "referralid"],
//       "Business Category": ["businesscategory", "category"],
//       "Business Amount": ["businessamount", "amount", "businessamt"],
//       "Business Value": ["businessvalue", "value"],
//       "Business Date": ["businessdate", "date", "transactiondate", "bisdate"],
//     };
//     const headerRowIndex = sheetRows.findIndex((cells) => {
//       const headers = new Set(cells.map(normalizeHeader));
//       return requiredColumns.every((column) =>
//         headerAliases[column].some((alias) => headers.has(alias))
//       );
//     });
//     const headerRow = headerRowIndex >= 0 ? sheetRows[headerRowIndex] : [];
//     const columnIndexes = new Map();
//     headerRow.forEach((header, index) => {
//       const normalized = normalizeHeader(header);
//       if (!columnIndexes.has(normalized)) columnIndexes.set(normalized, index);
//     });

//     const missingColumns = requiredColumns.filter(
//       (column) => !headerAliases[column].some((alias) => columnIndexes.has(alias))
//     );

//     if (missingColumns.length) {
//       return res.status(400).json({
//         success: false,
//         message: `Missing columns: ${missingColumns.join(", ")}`,
//       });
//     }

//     const canonicalColumnIndexes = new Map(
//       requiredColumns.map((column) => [
//         column,
//         headerAliases[column]
//           .map((alias) => columnIndexes.get(alias))
//           .find((index) => index !== undefined),
//       ])
//     );
//     const rows = sheetRows
//       .slice(headerRowIndex + 1)
//       .filter((cells) => cells.some((cell) => cell !== "" && cell !== null && cell !== undefined))
//       .map((cells) => Object.fromEntries(
//         requiredColumns.map((column) => [column, cells[canonicalColumnIndexes.get(column)] ?? ""])
//       ));

//     if (!rows.length) {
//       return res.status(400).json({
//         success: false,
//         message: "No records found below the Excel header row.",
//       });
//     }

//     const getCell = (row, column) => {
//       return row[column];
//     };

//     // 5. Date validation
//     const parseBusinessDate = (value) => {
//       if (value instanceof Date && !isNaN(value.getTime())) {
//         return value;
//       }

//       if (typeof value === "number") {
//         const parsed = XLSX.SSF.parse_date_code(value);

//         if (!parsed) return null;

//         return new Date(
//           parsed.y,
//           parsed.m - 1,
//           parsed.d
//         );
//       }

//       const dateText = String(value).trim();

//       const match = dateText.match(
//         /^(\d{2})[-/](\d{2})[-/](\d{4})$/
//       );

//       if (match) {
//         const [, day, month, year] = match;

//         const date = new Date(
//           Number(year),
//           Number(month) - 1,
//           Number(day)
//         );

//         if (
//           date.getDate() !== Number(day) ||
//           date.getMonth() !== Number(month) - 1 ||
//           date.getFullYear() !== Number(year)
//         ) {
//           return null;
//         }

//         return date;
//       }

//       const date = new Date(dateText);

//       return isNaN(date.getTime()) ? null : date;
//     };

//     // 6. Validate every Excel row
//     const errors = [];
//     const preparedRows = [];
//     const associateIDs = new Set();

//     rows.forEach((row, index) => {
//       const rowNumber = index + 2;

//       const associateID = String(getCell(row, "Associate ID") || "")
//         .trim()
//         .toUpperCase();

//       const category = String(getCell(row, "Business Category") || "")
//         .trim();

//       const amountValue = getCell(row, "Business Amount");
//       const businessValue = getCell(row, "Business Value");

//       const amount = Number(amountValue);
//       const value = Number(businessValue);

//       const businessDate = parseBusinessDate(
//         getCell(row, "Business Date")
//       );

//       if (!associateID) {
//         errors.push(`Row ${rowNumber}: Associate ID is missing.`);
//       }

//       if (category !== businessCategory) {
//         errors.push(
//           `Row ${rowNumber}: Business Category "${category}" does not match "${businessCategory}".`
//         );
//       }

//       if (
//         amountValue === "" ||
//         !Number.isFinite(amount) ||
//         amount < 0
//       ) {
//         errors.push(`Row ${rowNumber}: Invalid Business Amount.`);
//       }

//       if (
//         businessValue === "" ||
//         !Number.isFinite(value) ||
//         value < 0
//       ) {
//         errors.push(`Row ${rowNumber}: Invalid Business Value.`);
//       }

//       if (!businessDate) {
//         errors.push(`Row ${rowNumber}: Invalid Business Date.`);
//       }

//       if (associateID) {
//         associateIDs.add(associateID);
//       }

//       preparedRows.push({
//         rowNumber,
//         associateID,
//         amount,
//         value,
//         businessDate,
//       });
//     });

//     // 7. Find associates in User collection
//     const users = await User.find({
//       referralID: { $in: [...associateIDs] },
//     }).select("_id referralID status");

//     const userMap = new Map(
//       users.map((user) => [
//         user.referralID.toUpperCase(),
//         user,
//       ])
//     );

//     preparedRows.forEach((row) => {
//       if (!row.associateID) return;

//       const associate = userMap.get(row.associateID);

//       if (!associate) {
//         errors.push(
//           `Row ${row.rowNumber}: Associate ${row.associateID} does not exist.`
//         );
//       } else if (associate.status !== "active") {
//         errors.push(
//           `Row ${row.rowNumber}: Associate ${row.associateID} is disabled.`
//         );
//       } else {
//         row.associate = associate;
//       }
//     });

//     // 8. Stop if any row has an error
//     if (errors.length > 0) {
//       return res.status(400).json({
//         success: false,
//         message: "Excel validation failed. No records imported.",
//         errors,
//       });
//     }

//     // 9. Check logged-in employee
//     const createdBy = req.employee?.id;

//     if (!createdBy || !mongoose.isValidObjectId(createdBy)) {
//       return res.status(401).json({
//         success: false,
//         message: "Employee authentication required.",
//       });
//     }

//     // 10. Generate one batch ID
//     importBatchID = `IMPORT-${randomUUID()}`;

//     // 11. Prepare all business records
//     const records = preparedRows.map((row) => ({
//       associateID: row.associate._id,
//       businessAmount: row.amount,
//       businessValue: row.value,
//       businessDate: row.businessDate,

//       businessCategory,
//       businessSource: "import",
//       businessStatus: "Approved",

//       creditDate: new Date(),
//       createdBy,
//       importBatchID,
//     }));

//     // 12. Save business records
//     // Use create() so your existing schema validation and ID hook run.
//     const savedRecords = [];

//     try {
//       for (let i = 0; i < records.length; i++) {
//         const recordData = { ...records[i] };

//         // Save original Excel file on first record only
//         if (i === 0) {
//           recordData.excelFileName = req.file.originalname;
//           recordData.excelFileData = req.file.buffer;
//           recordData.excelMimeType = req.file.mimetype;
//         }

//         const savedRecord = await ImportedBusinessHistory.create(recordData);

//         savedRecords.push(savedRecord._id);
//       }
//     } catch (saveError) {
//       // Roll back records from this import if saving fails
//       await ImportedBusinessHistory.deleteMany({ importBatchID });
//       throw saveError;
//     }

//     return res.status(201).json({
//       success: true,
//       message: "Business Excel imported successfully.",
//       importBatchID,
//       totalRecords: savedRecords.length,
//     });

//   } catch (error) {
//     console.error("Business Excel Import Error:", error);

//     return res.status(500).json({
//       success: false,
//       message: error.message || "Excel import failed.",
//     });
//   }
// };











export const ImportBusinessHistory = async (req, res) => {
  let importBatchID = null;

  try {
    // 1. Check Excel file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload an Excel file.",
      });
    }

    // 2. Get business category
    const { businessCategory } = req.body;

    const allowedCategories = [
      "VNEX Herbal",
      "VNEX Mart",
      "VNEX Travels",
      "Bandhan",
      "Beema Bazaar",
    ];

    if (!allowedCategories.includes(businessCategory)) {
      return res.status(400).json({
        success: false,
        message: "Invalid business category.",
      });
    }

    // 3. Read Excel file
    const workbook = XLSX.read(req.file.buffer, {
      type: "buffer",
      cellDates: true,
    });

    const sheetName = workbook.SheetNames[0];

    if (!sheetName) {
      return res.status(400).json({
        success: false,
        message: "Excel sheet is empty.",
      });
    }

    const worksheet = workbook.Sheets[sheetName];

    const sheetRows = XLSX.utils.sheet_to_json(worksheet, {
      header: 1,
      defval: "",
      raw: true,
      blankrows: false,
    });

    if (!sheetRows.length) {
      return res.status(400).json({
        success: false,
        message: "No records found in Excel file.",
      });
    }

    // 4. Validate Excel columns
    const normalizeHeader = (value) =>
      String(value || "")
        .replace(/\uFEFF/g, "")
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

    const requiredColumns = [
      "Associate ID",
      "Business Category",
      "Business Amount",
      "Business Value",
      "Business Source",
      "Business Date",
    ];

    const headerAliases = {
      "Associate ID": [
        "associateid",
        "associatecode",
        "referralid",
      ],
      "Business Category": [
        "businesscategory",
        "category",
      ],
      "Business Amount": [
        "businessamount",
        "amount",
        "businessamt",
      ],
      "Business Value": [
        "businessvalue",
        "value",
      ],
      "Business Source": [
        "businesssource",
        "source",
      ],
      "Business Date": [
        "businessdate",
        "date",
        "transactiondate",
        "bisdate",
      ],
    };

    const headerRowIndex = sheetRows.findIndex((cells) => {
      const headers = new Set(cells.map(normalizeHeader));

      return requiredColumns.every((column) =>
        headerAliases[column].some((alias) =>
          headers.has(alias)
        )
      );
    });

    const headerRow =
      headerRowIndex >= 0 ? sheetRows[headerRowIndex] : [];

    const columnIndexes = new Map();

    headerRow.forEach((header, index) => {
      const normalized = normalizeHeader(header);

      if (!columnIndexes.has(normalized)) {
        columnIndexes.set(normalized, index);
      }
    });

    const missingColumns = requiredColumns.filter(
      (column) =>
        !headerAliases[column].some((alias) =>
          columnIndexes.has(alias)
        )
    );

    if (missingColumns.length) {
      return res.status(400).json({
        success: false,
        message: `Missing columns: ${missingColumns.join(", ")}`,
      });
    }

    const canonicalColumnIndexes = new Map(
      requiredColumns.map((column) => [
        column,
        headerAliases[column]
          .map((alias) => columnIndexes.get(alias))
          .find((index) => index !== undefined),
      ])
    );

    const rows = sheetRows
      .slice(headerRowIndex + 1)
      .filter((cells) =>
        cells.some(
          (cell) =>
            cell !== "" &&
            cell !== null &&
            cell !== undefined
        )
      )
      .map((cells) =>
        Object.fromEntries(
          requiredColumns.map((column) => [
            column,
            cells[canonicalColumnIndexes.get(column)] ?? "",
          ])
        )
      );

    if (!rows.length) {
      return res.status(400).json({
        success: false,
        message: "No records found below the Excel header row.",
      });
    }

    const getCell = (row, column) => row[column];

    // 5. Parse business date
    const parseBusinessDate = (value) => {
      if (value instanceof Date && !isNaN(value.getTime())) {
        return value;
      }

      if (typeof value === "number") {
        const parsed = XLSX.SSF.parse_date_code(value);

        if (!parsed) return null;

        return new Date(
          parsed.y,
          parsed.m - 1,
          parsed.d
        );
      }

      const dateText = String(value).trim();

      const match = dateText.match(
        /^(\d{2})[-/](\d{2})[-/](\d{4})$/
      );

      if (match) {
        const [, day, month, year] = match;

        const date = new Date(
          Number(year),
          Number(month) - 1,
          Number(day)
        );

        if (
          date.getDate() !== Number(day) ||
          date.getMonth() !== Number(month) - 1 ||
          date.getFullYear() !== Number(year)
        ) {
          return null;
        }

        return date;
      }

      const date = new Date(dateText);

      return isNaN(date.getTime()) ? null : date;
    };

    // 6. Validate every Excel row
    const errors = [];
    const preparedRows = [];
    const associateIDs = new Set();

    rows.forEach((row, index) => {
      const rowNumber = headerRowIndex + index + 2;

      const associateID = String(
        getCell(row, "Associate ID") || ""
      )
        .trim()
        .toUpperCase();

      const category = String(
        getCell(row, "Business Category") || ""
      ).trim();

      const amountValue = getCell(row, "Business Amount");
      const businessValue = getCell(row, "Business Value");

      const amount = Number(amountValue);
      const value = Number(businessValue);

      const businessDate = parseBusinessDate(
        getCell(row, "Business Date")
      );

      if (!associateID) {
        errors.push(
          `Row ${rowNumber}: Associate ID is missing.`
        );
      }

      if (category !== businessCategory) {
        errors.push(
          `Row ${rowNumber}: Business Category "${category}" does not match "${businessCategory}".`
        );
      }

      if (
        amountValue === "" ||
        !Number.isFinite(amount) ||
        amount < 0
      ) {
        errors.push(
          `Row ${rowNumber}: Invalid Business Amount.`
        );
      }

      if (
        businessValue === "" ||
        !Number.isFinite(value) ||
        value < 0
      ) {
        errors.push(
          `Row ${rowNumber}: Invalid Business Value.`
        );
      }

      if (!businessDate) {
        errors.push(
          `Row ${rowNumber}: Invalid Business Date.`
        );
      }

      if (associateID) {
        associateIDs.add(associateID);
      }

      preparedRows.push({
        rowNumber,
        associateID,
        amount,
        value,
        businessDate,
      });
    });

    // 7. Find associates in User collection
    const users = await User.find({
      referralID: { $in: [...associateIDs] },
    }).select("_id referralID status");

    const userMap = new Map(
      users.map((user) => [
        user.referralID.toUpperCase(),
        user,
      ])
    );

    preparedRows.forEach((row) => {
      if (!row.associateID) return;

      const associate = userMap.get(row.associateID);

      if (!associate) {
        errors.push(
          `Row ${row.rowNumber}: Associate ${row.associateID} does not exist.`
        );
      } else if (associate.status !== "active") {
        errors.push(
          `Row ${row.rowNumber}: Associate ${row.associateID} is disabled.`
        );
      } else {
        row.associate = associate;
      }
    });

    // 8. Stop if validation errors exist
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: "Excel validation failed. No records imported.",
        errors,
      });
    }

    // 9. Check logged-in employee
    const createdB = req.employee?.id;
    // const createdByCode = String(req.employee?.empCode || "").trim().toUpperCase();
    const createdBy = String(req.employee?.empName || "").trim();

    if (!createdB || !mongoose.isValidObjectId(createdB) ) {
      return res.status(401).json({
        success: false,
        message: "Employee authentication required.",
      });
    }

    // 10. Generate unique batch ID
    importBatchID = `IMPORT-${randomUUID()}`;

    // 11. Calculate total Business Amount
    const totalBusinessAmount = preparedRows.reduce(
      (total, row) => total + row.amount,
      0
    );

    // 12. Calculate total Business Value
    const totalBusinessValue = preparedRows.reduce(
      (total, row) => total + row.value,
      0
    );

    // 13. Save Excel file and totals in BusinessImportBatch
    await BusinessImportBatch.create({
      importBatchID,
      excelFileName: req.file.originalname,
      excelFileData: req.file.buffer,
      excelMimeType: req.file.mimetype,
      businessCategory,
      totalBusinessAmount,
      totalBusinessValue,
      totalRecords: preparedRows.length,
      // createdBy,
      // createdByCode,
      createdBy,
    });

    // 14. Prepare individual associate records
    const records = preparedRows.map((row) => ({
      associateID: row.associate._id,
      businessAmount: row.amount,
      businessValue: row.value,
      businessDate: row.businessDate,
      businessCategory,
      businessSource: "import",
      businessStatus: "Approved",
      creditDate: new Date(),
      createdBy: createdB,
      importBatchID,
    }));

    // 15. Save individual records
    const savedRecords = [];

    try {
      for (const recordData of records) {
        const savedRecord =
          await BusinessHistory.create(recordData);

        savedRecords.push(savedRecord._id);
      }
    } catch (saveError) {
      // Delete imported records if saving fails
      await BusinessHistory.deleteMany({
        importBatchID,
      });

      // Delete batch summary too
      await BusinessImportBatch.deleteOne({
        importBatchID,
      });

      throw saveError;
    }

    // 16. Send success response
    return res.status(201).json({
      success: true,
      message: "Business Excel imported successfully.",
      importBatchID,
      totalRecords: savedRecords.length,
      totalBusinessAmount,
      totalBusinessValue,
    });

  } catch (error) {
    console.error(
      "Business Excel Import Error:",
      error
    );

    return res.status(500).json({
      success: false,
      message: error.message || "Excel import failed.",
    });
  }
};
