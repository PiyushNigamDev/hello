// import Employee from "../model/Employee.js";
// import Counter from "../model/counter.js";
// import jwt from "jsonwebtoken";

// export const employeeLogin = async (req, res) => {
//     try {
//         const empEmail = String(
//             req.body?.email ?? ""
//         ).trim().toLowerCase();

//         const password = req.body?.password;

//         if (!empEmail || !password) {
//             return res.status(400).json({
//                 status: false,
//                 message: "Email and password are required."
//             });
//         }

//         if (!process.env.JWT_SECRET) {
//             return res.status(500).json({
//                 status: false,
//                 message: "Login is not configured."
//             });
//         }

//         const employee = await Employee.findOne({
//             empEmail,
//             status: "Active",
//             type: { $in: [1, 3, 4] }
//         }).select("+password");

//         if (!employee) {
//             return res.status(401).json({
//                 status: false,
//                 message: "Invalid email or password."
//             });
//         }

//         const isMatch = await bcrypt.compare(
//             password,
//             employee.password
//         );

//         if (!isMatch) {
//             return res.status(401).json({
//                 status: false,
//                 message: "Invalid email or password."
//             });
//         }

//         const token = jwt.sign(
//             {
//                 id: employee._id,
//                 type: employee.type
//             },
//             process.env.JWT_SECRET,
//             { expiresIn: "1d" }
//         );

//         return res.status(200).json({
//             status: true,
//             message: "Login successful.",
//             token,
//             employee: {
//                 id: employee._id,
//                 empCode: employee.empCode,
//                 empName: employee.empName,
//                 empEmail: employee.empEmail,
//                 type: employee.type,
//                 memberType: employee.memberType
//             }
//         });

//     } catch (error) {
//         console.error("Employee login error:", error);

//         return res.status(500).json({
//             status: false,
//             message: "Something went wrong during login."
//         });
//     }
// };





// export const empRegister = async (req, res) => {
//     const body = req.body ?? {};
//     const empName = String(body.empName ?? "").trim();
//     const empPan = String(body.empPan ?? "").trim().toUpperCase();
//     const empAadhaar = String(body.empAadhaar ?? "").trim();
//     const empEmail = String(body.empEmail ?? "").trim().toLowerCase();
//     const empMobile = String(body.empMobile ?? "").trim();
//     const gender = String(body.gender ?? "").trim().toLowerCase();
//     const relationType = String(body.relationType ?? "").trim();
//     const relationName = String(body.relationName ?? "").trim();
//     const allowedStatuses = ["Active", "Inactive", "Resigned", "Terminated"];
//     const allowedGenders = ["male", "female", "others"];
//     const allowedRelations = ["Son of", "Daughter of", "Wife of"];
//     const employeeStatus = String(body.status ?? "Active").trim();

//     if (!empName || !empPan || !empAadhaar || !empEmail || !empMobile || !gender || !relationType || !relationName) {
//         return res.status(400).json({ status: false, message: "Employee name, gender, relation, father/spouse name, PAN, Aadhaar, email, and mobile are required." });
//     }
//     if (!allowedGenders.includes(gender)) return res.status(400).json({ status: false, message: "Choose a valid gender.", field: "gender" });
//     if (!allowedRelations.includes(relationType)) return res.status(400).json({ status: false, message: "Choose S/O, D/O, or W/O.", field: "relationType" });
//     if (!allowedStatuses.includes(employeeStatus)) {
//         return res.status(400).json({ status: false, message: "Status must be Active, Inactive, Resigned, or Terminated.", field: "status" });
//     }
//     if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(empPan)) {
//         return res.status(400).json({ status: false, message: "Enter a valid PAN number.", field: "empPan" });
//     }
//     if (!/^\d{12}$/.test(empAadhaar)) {
//         return res.status(400).json({ status: false, message: "Aadhaar number must contain 12 digits.", field: "empAadhaar" });
//     }
//     if (!/^\S+@\S+\.\S+$/.test(empEmail)) {
//         return res.status(400).json({ status: false, message: "Enter a valid email address.", field: "empEmail" });
//     }

//     try {
//         let empCode;
//         do {
//             const employeeCodeCounter = await Counter.findOneAndUpdate(
//                 { name: "employeeCode" },
//                 { $inc: { seq: 1 } },
//                 { new: true, upsert: true },
//             );
//             empCode = `EMP${String(employeeCodeCounter.seq).padStart(5, "0")}`;
//         } while (await Employee.exists({ empCode }));
//         const existingEmployee = await Employee.findOne({
//             $or: [
//                 { empMobile },
//                 { empPan },
//                 { empAadhaar: Number(empAadhaar) },
//                 { $expr: { $eq: [{ $toLower: "$empEmail" }, empEmail] } },
//             ],
//         });
//         if (existingEmployee) {
//             return res.status(400).json({ message: "Employee already registered", status: false });
//         }

//         const newEmp = await Employee.create({
//             ...body,
//             empCode,
//             empName,
//             gender,
//             relationType,
//             relationName,
//             empPan,
//             empAadhaar: Number(empAadhaar),
//             empEmail,
//             empMobile,
//             photo: req.file ? `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}` : body.photo || "",
//             status: employeeStatus,
//         });
//         return res.status(201).json({
//             message: "Employee registered successfully",
//             status: true,
//             data: {
//                 id: newEmp._id,
//                 empCode: newEmp.empCode,
//                 empName: newEmp.empName,
//                 empEmail: newEmp.empEmail,
//                 empMobile: newEmp.empMobile,
//                 salary: newEmp.salary,
//                 memberType: newEmp.memberType,
//                 dateOfOperation: newEmp.dateOfOperation,
//                 status: newEmp.status,
//             },
//         });
//     } catch (err) {
//         if (err.code === 11000) {
//             return res.status(409).json({ status: false, message: "An employee with one of these details is already registered." });
//         }
//         if (err.name === "ValidationError" || err.name === "CastError") {
//             return res.status(400).json({ status: false, message: err.message });
//         }
//         return res.status(500).json({ message: err.message, status: false });
//     }
// };

// export const updateEmployee = async (req, res) => {
//     const editableFields = [
//         "empName", "gender", "relationType", "relationName", "empMobile", "empEmail", "empAadhaar", "empPan", "dob",
//         "fullAddress", "state", "district", "city", "pincode", "bankAccountNumber", "bankName", "branchName", "accountType",
//         "ifscCode", "nomineeName", "nomineeMobile", "nomineeRelation", "nomineeDob", "salary", "memberType", "dateOfOperation", "status",
//     ];
//     const dateFields = new Set(["dob", "nomineeDob", "dateOfOperation"]);
//     const updates = {};

//     for (const field of editableFields) {
//         if (Object.hasOwn(req.body ?? {}, field)) {
//             const value = req.body[field];
//             updates[field] = dateFields.has(field) && value === "" ? null : typeof value === "string" ? value.trim() : value;
//         }
//     }
//     if (updates.empName) updates.empName = updates.empName.trim();
//     if (updates.empPan) updates.empPan = updates.empPan.toUpperCase();
//     if (updates.empEmail) updates.empEmail = updates.empEmail.toLowerCase();
//     if (updates.ifscCode) updates.ifscCode = updates.ifscCode.toUpperCase();
//     if (updates.gender) updates.gender = updates.gender.toLowerCase();
//     if (updates.empAadhaar !== undefined && updates.empAadhaar !== "") updates.empAadhaar = Number(updates.empAadhaar);
//     if (updates.salary === "") updates.salary = null;
//     else if (updates.salary !== undefined) updates.salary = Number(updates.salary);
//     if (req.file) updates.photo = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

//     if (!updates.empName || !updates.gender || !updates.relationType || !updates.relationName || !updates.empMobile || !updates.empEmail || !updates.empAadhaar || !updates.empPan) {
//         return res.status(400).json({ status: false, message: "Name, gender, relation, father/spouse name, mobile, email, Aadhaar, and PAN are required." });
//     }
//     if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(updates.empPan)) {
//         return res.status(400).json({ status: false, field: "empPan", message: "Enter a valid PAN number." });
//     }
//     if (!/^\d{12}$/.test(String(updates.empAadhaar))) {
//         return res.status(400).json({ status: false, field: "empAadhaar", message: "Aadhaar number must contain 12 digits." });
//     }

//     try {
//         const duplicate = await Employee.findOne({
//             _id: { $ne: req.params.id },
//             $or: [
//                 { empMobile: updates.empMobile },
//                 { empPan: updates.empPan },
//                 { empAadhaar: updates.empAadhaar },
//                 { $expr: { $eq: [{ $toLower: "$empEmail" }, updates.empEmail] } },
//             ],
//         }).select("_id").lean();
//         if (duplicate) return res.status(409).json({ status: false, message: "An employee with one of these details is already registered." });

//         const employee = await Employee.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true, runValidators: true }).select("-__v").lean();
//         if (!employee) return res.status(404).json({ status: false, message: "Employee not found." });
//         return res.status(200).json({ status: true, message: "Employee details updated.", data: { ...employee, id: String(employee._id) } });
//     } catch (err) {
//         if (err.code === 11000) return res.status(409).json({ status: false, message: "An employee with one of these details is already registered." });
//         return res.status(400).json({ status: false, message: err.message || "Unable to update employee." });
//     }
// };

// export const getEmployees = async (_req, res) => {
//     try {
//         const employees = await Employee.find()
//             .select("empCode empName empEmail empMobile salary memberType dateOfOperation status createdAt")
//             .sort({ createdAt: -1 })
//             .lean();
//         return res.status(200).json({ status: true, data: employees });
//     } catch (err) {
//         return res.status(500).json({ status: false, message: err.message });
//     }
// };

// // export const getMyEmployeeProfile = async (req, res) => {
//     try {
//         const employee = await Employee.findById(req.employee.id).select("-password -__v").lean();
//         if (!employee || employee.type !== req.employee.type || employee.status !== "Active") return fail(res, 404, "Employee profile not found.");
//         return res.status(200).json({ status: true, data: employee });
//     } catch (err) {
//         console.error("Get staff profile error:", err);
//         return fail(res, 500, "Unable to load your employee profile.");
//     }
// };
// export const getEmployeeById = async (req, res) => {
// //     try {
//         const employee = await Employee.findById(req.params.id).select("-__v").lean();
//         if (!employee) return res.status(404).json({ status: false, message: "Employee not found." });
//         return res.status(200).json({ status: true, data: employee });
//     } catch (err) {
//         return res.status(400).json({ status: false, message: err.message || "Unable to load employee details." });
//     }
// };






import Employee, { typeByMember } from "../model/Employee.js";
import Counter from "../model/counter.js";
import jwt from "jsonwebtoken";

const MOBILE_RE = /^\d{10}$/;
const PAN_RE = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
const AADHAAR_RE = /^[1-9]\d{11}$/;
const EMAIL_RE = /^\S+@\S+\.\S+$/;

const ALLOWED_STATUSES = ["Active", "Inactive", "Resigned", "Terminated"];
const ALLOWED_GENDERS = ["male", "female", "others"];
const ALLOWED_RELATIONS = ["Son of", "Daughter of", "Wife of"];

const OPTIONAL_FIELDS = [
    "dob", "fullAddress", "state", "district", "city", "pincode",
    "bankAccountNumber", "bankName", "branchName", "accountType", "ifscCode",
    "nomineeName", "nomineeMobile", "nomineeRelation", "nomineeDob",
    "salary", "dateOfOperation",
];

const DUPLICATE_LABELS = {
    empMobile: "mobile number",
    empPan: "PAN",
    empAadhaar: "Aadhaar number",
    empEmail: "email address",
    empCode: "employee code",
};

const fail = (res, code, message, field) =>
    res.status(code).json({ status: false, message, ...(field ? { field } : {}) });

const photoToDataUrl = (file) => `data:${file.mimetype};base64,${file.buffer.toString("base64")}`;

const duplicateMessage = (err) => {
    const key = Object.keys(err.keyPattern ?? {})[0];
    const label = DUPLICATE_LABELS[key];
    return label
        ? `An employee with this ${label} is already registered.`
        : "An employee with one of these details is already registered.";
};

/* ============================ LOGIN ============================ */
export const employeeLogin = async (req, res) => {
    try {
        const submittedCode = String(req.body?.empCode ?? "").trim().toUpperCase();
        const empCode = submittedCode.replace(/^VIE/, "EMP");
        const password = req.body?.password;

        if (!empCode || !password) return fail(res, 400, "VIE code and password are required.");
        if (!process.env.JWT_SECRET) return fail(res, 500, "Login is not configured.");


        const employee = await Employee.findOne({
            empCode: { $in: [empCode, submittedCode] },
            status: "Active",
            type: { $in: [1, 3, 4] },
        }).select("+password");

        // same message for "no such user" and "wrong password"
        if (!employee || !(await employee.comparePassword(String(password)))) {
            return fail(res, 401, "Invalid VIE code or password.");
        }

        const token = jwt.sign(
            { id: employee._id, type: employee.type },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        return res.status(200).json({
            status: true,
            message: "Login successful.",
            token,
            employee: {
                id: employee._id,
                empCode: employee.empCode,
                empName: employee.empName,
                empEmail: employee.empEmail,
                type: employee.type,
                memberType: employee.memberType,
            },
        });
    } catch (error) {
        console.error("Employee login error:", error);
        return fail(res, 500, "Something went wrong during login.");
    }
};

/* ============================ REGISTER ============================ */
export const empRegister = async (req, res) => {
    const body = req.body ?? {};
    const empName = String(body.empName ?? "").trim();
    const empPan = String(body.empPan ?? "").trim().toUpperCase();
    const empAadhaar = String(body.empAadhaar ?? "").trim();
    const empEmail = String(body.empEmail ?? "").trim().toLowerCase();
    const empMobile = String(body.empMobile ?? "").trim();
    const gender = String(body.gender ?? "").trim().toLowerCase();
    const relationType = String(body.relationType ?? "").trim();
    const relationName = String(body.relationName ?? "").trim();
    const employeeStatus = String(body.status ?? "Active").trim();
    const memberType = String(body.memberType ?? "").trim();
    const password = String(body.password ?? "");

    if (!empName || !empPan || !empAadhaar || !empEmail || !empMobile || !gender || !relationType || !relationName) {
        return fail(res, 400, "Employee name, gender, relation, father/spouse name, PAN, Aadhaar, email, and mobile are required.");
    }
    if (!ALLOWED_GENDERS.includes(gender)) return fail(res, 400, "Choose a valid gender.", "gender");
    if (!ALLOWED_RELATIONS.includes(relationType)) return fail(res, 400, "Choose S/O, D/O, or W/O.", "relationType");
    if (!ALLOWED_STATUSES.includes(employeeStatus)) {
        return fail(res, 400, "Status must be Active, Inactive, Resigned, or Terminated.", "status");
    }
    if (!typeByMember[memberType]) return fail(res, 400, "Choose a valid member type.", "memberType");
    if (password.length < 8) return fail(res, 400, "Password must be at least 8 characters.", "password");
    if (!PAN_RE.test(empPan)) return fail(res, 400, "Enter a valid PAN number.", "empPan");
    if (!AADHAAR_RE.test(empAadhaar)) return fail(res, 400, "Aadhaar number must contain 12 digits.", "empAadhaar");
    if (!EMAIL_RE.test(empEmail)) return fail(res, 400, "Enter a valid email address.", "empEmail");
    if (!MOBILE_RE.test(empMobile)) return fail(res, 400, "Mobile number must contain 10 digits.", "empMobile");

    try {
        const existingEmployee = await Employee.findOne({
            $or: [
                { empMobile },
                { empPan },
                { empAadhaar: Number(empAadhaar) },
                { $expr: { $eq: [{ $toLower: "$empEmail" }, empEmail] } },
            ],
        });
        if (existingEmployee) return fail(res, 400, "Employee already registered");

        // generate the code only after all checks pass, so failed attempts don't burn numbers
        let empCode;
        do {
            const counter = await Counter.findOneAndUpdate(
                { name: "employeeCode" },
                { $inc: { seq: 1 } },
                { new: true, upsert: true }
            );
            empCode = `VIE${String(counter.seq).padStart(5, "0")}`;
        } while (await Employee.exists({ empCode }));

        // only whitelisted optional fields are accepted from the request body
        const extra = Object.fromEntries(
            OPTIONAL_FIELDS
                .filter((key) => body[key] !== undefined && body[key] !== "")
                .map((key) => [key, body[key]])
        );

        const newEmp = await Employee.create({
            ...extra,
            createdBy: req.employee?.empCode || "",
            empCode,
            empName,
            gender,
            relationType,
            relationName,
            empPan,
            empAadhaar: Number(empAadhaar),
            empEmail,
            empMobile,
            memberType,
            type: typeByMember[memberType], // always derived here, never taken from the browser
            password,                       // hashed by the pre("save") hook
            photo: req.file ? photoToDataUrl(req.file) : "",
            status: employeeStatus,
        });

        return res.status(201).json({
            message: "Employee registered successfully",
            status: true,
            data: {
                id: newEmp._id,
                empCode: newEmp.empCode,
                empName: newEmp.empName,
                empEmail: newEmp.empEmail,
                empMobile: newEmp.empMobile,
                salary: newEmp.salary,
                memberType: newEmp.memberType,
                type: newEmp.type,
                dateOfOperation: newEmp.dateOfOperation,
                status: newEmp.status,
            },
        });
    } catch (err) {
        if (err.code === 11000) return fail(res, 409, duplicateMessage(err));
        if (err.name === "ValidationError") {
            return fail(res, 400, Object.values(err.errors ?? {})[0]?.message ?? err.message);
        }
        if (err.name === "CastError") return fail(res, 400, err.message);
        console.error("Employee register error:", err);
        return fail(res, 500, "Something went wrong while registering the employee.");
    }
};

/* ============================ UPDATE ============================ */
export const updateEmployee = async (req, res) => {
    // type, empCode and password are intentionally NOT editable here
    const editableFields = [
        "empName", "gender", "relationType", "relationName", "empMobile", "empEmail", "empAadhaar", "empPan", "dob",
        "fullAddress", "state", "district", "city", "pincode", "bankAccountNumber", "bankName", "branchName", "accountType",
        "ifscCode", "nomineeName", "nomineeMobile", "nomineeRelation", "nomineeDob", "salary", "memberType", "dateOfOperation", "status",
    ];
    const dateFields = new Set(["dob", "nomineeDob", "dateOfOperation"]);
    const updates = {};

    for (const field of editableFields) {
        if (Object.hasOwn(req.body ?? {}, field)) {
            const value = req.body[field];
            updates[field] =
                dateFields.has(field) && value === "" ? null : typeof value === "string" ? value.trim() : value;
        }
    }

    if (updates.empPan) updates.empPan = updates.empPan.toUpperCase();
    if (updates.empEmail) updates.empEmail = updates.empEmail.toLowerCase();
    if (updates.ifscCode) updates.ifscCode = updates.ifscCode.toUpperCase();
    if (updates.gender) updates.gender = updates.gender.toLowerCase();
    if (updates.empAadhaar !== undefined && updates.empAadhaar !== "") updates.empAadhaar = Number(updates.empAadhaar);
    if (updates.salary === "") updates.salary = null;
    else if (updates.salary !== undefined) updates.salary = Number(updates.salary);
    if (req.file) updates.photo = photoToDataUrl(req.file);

    if (!updates.empName || !updates.gender || !updates.relationType || !updates.relationName || !updates.empMobile || !updates.empEmail || !updates.empAadhaar || !updates.empPan) {
        return fail(res, 400, "Name, gender, relation, father/spouse name, mobile, email, Aadhaar, and PAN are required.");
    }
    if (!PAN_RE.test(updates.empPan)) return fail(res, 400, "Enter a valid PAN number.", "empPan");
    if (!AADHAAR_RE.test(String(updates.empAadhaar))) return fail(res, 400, "Aadhaar number must contain 12 digits.", "empAadhaar");
    if (!EMAIL_RE.test(updates.empEmail)) return fail(res, 400, "Enter a valid email address.", "empEmail");
    if (!MOBILE_RE.test(updates.empMobile)) return fail(res, 400, "Mobile number must contain 10 digits.", "empMobile");

    // keep `type` in sync, otherwise the person lands on the wrong dashboard
    if (updates.memberType !== undefined) {
        if (!typeByMember[updates.memberType]) return fail(res, 400, "Choose a valid member type.", "memberType");
        updates.type = typeByMember[updates.memberType];
    }

    try {
        const duplicate = await Employee.findOne({
            _id: { $ne: req.params.id },
            $or: [
                { empMobile: updates.empMobile },
                { empPan: updates.empPan },
                { empAadhaar: updates.empAadhaar },
                { $expr: { $eq: [{ $toLower: "$empEmail" }, updates.empEmail] } },
            ],
        }).select("_id").lean();
        if (duplicate) return fail(res, 409, "An employee with one of these details is already registered.");

        const employee = await Employee.findByIdAndUpdate(
            req.params.id,
            { $set: updates },
            { new: true, runValidators: true }
        ).select("-__v").lean();

        if (!employee) return fail(res, 404, "Employee not found.");
        return res.status(200).json({
            status: true,
            message: "Employee details updated.",
            data: { ...employee, id: String(employee._id) },
        });
    } catch (err) {
        if (err.code === 11000) return fail(res, 409, duplicateMessage(err));
        if (err.name === "ValidationError") {
            return fail(res, 400, Object.values(err.errors ?? {})[0]?.message ?? err.message);
        }
        if (err.name === "CastError") return fail(res, 400, "Invalid employee id or value.");
        console.error("Employee update error:", err);
        return fail(res, 500, "Unable to update employee.");
    }
};

/* ============================ READ ============================ */
export const getEmployees = async (_req, res) => {
    try {
        const employees = await Employee.find()
            .select("empCode empName empEmail empMobile salary memberType type dateOfOperation status createdAt")
            .sort({ createdAt: -1 })
            .lean();
        return res.status(200).json({ status: true, data: employees });
    } catch (err) {
        console.error("Get employees error:", err);
        return fail(res, 500, "Unable to load employees.");
    }
};

export const getMyEmployeeProfile = async (req, res) => {
    try {
        const employee = await Employee.findById(req.employee.id).select("-password -__v").lean();
        if (!employee || employee.type !== req.employee.type || employee.status !== "Active") return fail(res, 404, "Employee profile not found.");
        return res.status(200).json({ status: true, data: employee });
    } catch (err) {
        console.error("Get staff profile error:", err);
        return fail(res, 500, "Unable to load your employee profile.");
    }
};
export const getEmployeeById = async (req, res) => {
    try {
        const employee = await Employee.findById(req.params.id).select("-__v").lean();
        if (!employee) return fail(res, 404, "Employee not found.");
        return res.status(200).json({ status: true, data: employee });
    } catch (err) {
        if (err.name === "CastError") return fail(res, 400, "Invalid employee id.");
        console.error("Get employee error:", err);
        return fail(res, 500, "Unable to load employee details.");
    }
};
