// import User from "../model/User.js"
// import jwt from "jsonwebtoken";

// export const AssociateLogin = async (req, res) => {
//     const email = String(req.body?.email ?? "").trim().toLowerCase();
//     const password = req.body?.password;
//     if (email !== "associate@vnex.com" || password !== "Associate@123") {
//         return res.status(401).json({ status: false, message: "Incorrect email or password." });
//     }
//     if (!process.env.JWT_SECRET) {
//         return res.status(500).json({ status: false, message: "Associate login is not configured on the server." });
//     }
//     const token = jwt.sign({ role: "associate", email }, process.env.JWT_SECRET, { expiresIn: "8h" });
//     return res.status(200).json({ status: true, token, associate: { name: "Associate", email } });
// };

// const associateEditableFields = [
//     "name", "relationType", "relationName", "gender", "contact_no", "aadhaar_no", "pan", "email", "photo", "dob",
//     "fullAddress", "state", "district", "city", "pincode", "bankAccountNumber", "bankName", "branchName", "accountType",
//     "ifscCode", "nomineeName", "nomineeMobile", "nomineeRelation", "nomineeDob", "dateOfOperation",
// ];
// const userDateFields = ["dob", "nomineeDob", "dateOfOperation"];

// export const GetAssociateUsers = async (_req, res) => {
//     try {
//         const users = await User.find({}).select("-password -__v").sort({ createdAt: -1 }).lean();
//         return res.status(200).json({ status: true, count: users.length, data: users.map((user) => ({ ...user, id: String(user._id), status: String(user.status || "active").toLowerCase() })) });
//     } catch (err) {
//         return res.status(500).json({ status: false, message: err.message || "Unable to load users." });
//     }
// };

// export const UpdateAssociateUser = async (req, res) => {
//     try {
//         const updates = {};
//         const editableFields = req.employee ? [...associateEditableFields, "status", "aadhaarPhoto", "panPhoto"] : associateEditableFields;
//         for (const field of editableFields) {
//             if (Object.hasOwn(req.body ?? {}, field)) {
//                 const value = req.body[field];
//                 updates[field] = userDateFields.includes(field) && value === ""
//                     ? null
//                     : typeof value === "string" ? value.trim() : value;
//             }
//         }
//         if (updates.email) updates.email = updates.email.toLowerCase();
//         if (updates.pan) updates.pan = updates.pan.toUpperCase();
//         if (updates.ifscCode) updates.ifscCode = updates.ifscCode.toUpperCase();
//         if (updates.status) {
//             updates.status = String(updates.status).toLowerCase();
//             if (!["active", "disabled"].includes(updates.status)) return res.status(400).json({ status: false, message: "Status must be Active or Disabled." });
//         }
//         const user = await User.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true, runValidators: true }).select("-password -__v").lean();
//         if (!user) return res.status(404).json({ status: false, message: "User not found." });
//         return res.status(200).json({ status: true, message: "User details updated.", data: { ...user, id: String(user._id), status: user.status || "active" } });
//     } catch (err) {
//         if (err.code === 11000) return res.status(409).json({ status: false, message: "Email, contact, Aadhaar, or PAN is already in use." });
//         return res.status(400).json({ status: false, message: err.message || "Unable to update user." });
//     }
// };

// export const DeleteAssociateUser = async (req, res) => {
//     try {
//         const user = await User.findByIdAndDelete(req.params.id).select("_id").lean();
//         if (!user) return res.status(404).json({ status: false, message: "User not found." });
//         return res.status(200).json({ status: true, message: "User deleted." });
//     } catch (err) {
//         return res.status(400).json({ status: false, message: err.message || "Unable to delete user." });
//     }
// };

// export const ValidateRegistrationField=async(req,res)=>{
//     const {field,value}=req.query;
//     const normalizedValue=String(value ?? "").trim();
//     const checkableFields=["contact_no","aadhaar_no","pan","email"];

//     try{
//         if(field === "referralID"){
//             const user=await User.findOne({referralID:normalizedValue.toUpperCase()}).select("name referralID").lean();
//             return res.status(200).json({valid:Boolean(user),name:user?.name ?? null});
//         }

//         if(!checkableFields.includes(field) || !normalizedValue){
//             return res.status(400).json({message:"Invalid field or value"});
//         }

//         const query=field === "email"
//             ? {$expr:{$eq:[{$toLower:"$email"},normalizedValue.toLowerCase()]}}
//             : {[field]:normalizedValue};
//         const exists=await User.exists(query);
//         return res.status(200).json({available:!exists});
//     }catch(err){
//         return res.status(500).json({message:err.message});
//     }
// }

// const jwtGenerate = (existingUser) => {
//     if (!process.env.JWT_SECRET) {
//         throw new Error("JWT_SECRET is not configured");
//     }
//     return jwt.sign(existingUser, process.env.JWT_SECRET, { expiresIn: "7d" });
// }
// export const Register=async(req,res)=>{
//     const {name,relationType,relationName,gender, contact_no,aadhaar_no,pan, email,password,referralId}=req.body;
// try{
// if(referralId != null && String(referralId).trim()){
//     const referralExists=await User.exists({
//         referralID:String(referralId).trim().toUpperCase()
//     });
//     if(!referralExists){
//         return res.status(400).json({
//             message:"This is not a valid ReferralID",
//             status:false,
//             field:"referralId"
//         });
//     }
// }
// const reg=await User.findOne({
//     $or:[
//         {contact_no},
//         {aadhaar_no},
//         {pan:String(pan ?? "").trim().toUpperCase()},
//         {$expr:{$eq:[{$toLower:"$email"},String(email).trim().toLowerCase()]}}
//     ]
// })
// if(reg){
//     const field=reg.contact_no === contact_no
//         ? "contact_no"
//         : reg.aadhaar_no === aadhaar_no
//             ? "aadhaar_no"
//             : reg.pan === String(pan ?? "").trim().toUpperCase()
//                 ? "pan"
//                 : "email";
//     const fieldLabel={contact_no:"Contact number",aadhaar_no:"Aadhaar number",pan:"PAN number",email:"Email address"}[field];
//     return res.status(400).json({
//         message:`${fieldLabel} is already registered.`,
//         status:false,
//         field
//     })
// }
// const newReg=await User.create({ ...req.body, referredBy: referralId ? String(referralId).trim().toUpperCase() : null });
// return res.status(201).json({
//     message:"User Created Successfully",
//     status:true,
//     data:newReg
// })
// }catch(err){
//     return res.status(500).json({
//         status:false,
//         message:err.message
//     })
// }
// }








// export const Login = async (req, res) => {
//     try {
//         const body = req.body ?? {};
//         const associateId = String(body.associateId ?? "").trim().toUpperCase();
//         const password = body.password;

//         if (!associateId || typeof password !== "string" || !password) {
//             return res.status(400).json({ message: "Associate ID and password are required.", status: false });
//         }

//         const existingUser = await User.findOne({ referralID: associateId }).select("+password");
//         if (!existingUser || existingUser.status === "disabled" || !(await existingUser.matchPassword(password))) {
//             return res.status(401).json({ message: "Invalid Associate ID or password.", status: false });
//         }

//         const user = existingUser.toObject();
//         delete user.password;
//         delete user.__v;
//         const token = jwt.sign({ id: existingUser._id, role: "associate" }, process.env.JWT_SECRET, { expiresIn: "7d" });
//         return res.status(200).json({ message: "Login successful.", status: true, token, user });
//     } catch (error) {
//         console.error("Login error:", error);
//         return res.status(500).json({ message: "Unable to sign in.", status: false });
//     }
// };

// export const UpdateProfile = async (req, res) => {
//     const editableFields = [
//         "name", "relationType", "relationName", "gender", "contact_no", "aadhaar_no", "aadhaarPhoto", "pan", "panPhoto", "email", "photo",
//         "dob", "fullAddress", "state", "district", "city", "pincode",
//         "bankAccountNumber", "bankName", "branchName", "accountType", "ifscCode",
//         "nomineeName", "nomineeMobile", "nomineeRelation", "nomineeDob",
//         "dateOfOperation",
//     ];

//     try {
//         const body = req.body ?? {};
//         const updates = {};
//         for (const field of editableFields) {
//             if (!Object.prototype.hasOwnProperty.call(body, field)) continue;
//             const rawValue = body[field];
//             if (field === "pan" && !String(rawValue ?? "").trim()) continue;
//             if (["dob", "nomineeDob", "dateOfOperation"].includes(field) && rawValue === "") {
//                 updates[field] = null;
//             } else if (typeof rawValue === "string") {
//                 const value = rawValue.trim();
//                 updates[field] = field === "email" ? value.toLowerCase() : field === "pan" || field === "ifscCode" ? value.toUpperCase() : value;
//             } else {
//                 updates[field] = rawValue;
//             }
//         }
//         if (req.file) {
//             updates.photo = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
//         } else if (body.removePhoto === "true") {
//             updates.photo = "";
//         }

//         const requiredTextFields = ["name", "relationName", "contact_no", "aadhaar_no", "pan", "email"];
//         for (const field of requiredTextFields) {
//             if (Object.prototype.hasOwnProperty.call(updates, field) && !String(updates[field] ?? "").trim()) {
//                 return res.status(400).json({ status: false, field, message: `${field} is required.` });
//             }
//         }
//         if (updates.contact_no && !/^\d{10}$/.test(updates.contact_no)) {
//             return res.status(400).json({ status: false, field: "contact_no", message: "Enter a valid 10-digit contact number." });
//         }
//         if (updates.aadhaar_no && !/^\d{12}$/.test(updates.aadhaar_no)) {
//             return res.status(400).json({ status: false, field: "aadhaar_no", message: "Enter a valid 12-digit Aadhaar number." });
//         }
//         if (updates.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(updates.pan)) {
//             return res.status(400).json({ status: false, field: "pan", message: "Enter a valid PAN number." });
//         }
//         if (updates.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updates.email)) {
//             return res.status(400).json({ status: false, field: "email", message: "Enter a valid email address." });
//         }

//         const duplicateFields = ["contact_no", "aadhaar_no", "pan", "email"];
//         const duplicateQueries = duplicateFields.filter((field) => updates[field]).map((field) => (
//             field === "email"
//                 ? { $expr: { $eq: [{ $toLower: "$email" }, updates.email] }}
//                 :  { [field]: updates[field] }
//         ));
//         if (duplicateQueries.length) {
//             const existingUser = await User.findOne({ _id: { $ne: req.auth.id }, $or: duplicateQueries }).select("contact_no aadhaar_no pan email").lean();
//             if (existingUser) {
//                 const field = duplicateFields.find((key) => updates[key] && (
//                     key === "email"
//                         ? String(existingUser.email).toLowerCase() === updates.email
//                         : existingUser[key] === updates[key]
//                 ));
//                 const labels = { contact_no: "Contact number", aadhaar_no: "Aadhaar number", pan: "PAN number", email: "Email address" };
//                 return res.status(409).json({ status: false, field, message: `${labels[field]} is already registered.` });
//             }
//         }

//         const user = await User.findByIdAndUpdate(req.auth.id, { $set: updates }, {
//             new: true,
//             runValidators: true,
//         }).select("-password").lean();

//         if (!user) return res.status(404).json({ status: false, message: "User account not found." });
//         return res.status(200).json({ status: true, message: "Profile updated successfully.", user });
//     } catch (err) {
//         return res.status(400).json({ status: false, message: err.message || "Unable to update profile." });
//     }
// }


// export const GetMembers = async (_req, res) => {
//     try {
//         const members = await User.find({})
//             .select("referralID name relationType relationName gender contact_no email createdAt")
//             .sort({ createdAt: -1 })
//             .lean();

//         return res.status(200).json({ status: true, count: members.length, data: members });
//     } catch (err) {
//         return res.status(500).json({ status: false, message: err.message || "Unable to load members." });
//     }
// }
// export const getAllData=async(req,res)=>{
//     try{
//         const gets=await User.find(req.body);
//         return res.status(200).json({
//             message:"All Data get successfully",
//             status:true,
//             data:gets
//         })

//     }catch(err){
//         return res.status(500).json({
//             message:err.message,
//             status:false
//         })
//     }
// }

// export const getById=async(req,res)=>{
//     try{
// const getID= await User.findById(req.params.id);
// if(!getID){
//     return res.status(404).json({
//         message:"Data not exist",
//         status:false
//     })
// }
// return res.status(200).json({
//     message:"Data get by ID successfully",
//     data: getID,
//     status:true
// })
//     }catch(err){
//         return res.status(500).json({
//             status:false,
//             message:err.message
//         })
//     }
// }

// export const update=async(req,res)=>{
//     try{
// const updated=await User.findByIdAndUpdate(req.params.id, req.body,{new:true});
// return res.status(201).json({
//     message:"data updated successfully",
//     data:updated,
//     status:true

// })
//     }catch(err){
//         return res.status(500).json({
//             status:false,
//             message:err.message
//         })
//     }
// }








// export const GetProfile = async (req, res) => {
//     try {
//         const user = await User.findById(req.auth.id)
//             .select("-password -__v")
//             .lean();

//         if (!user) {
//             return res.status(404).json({
//                 status: false,
//                 message: "User account not found."
//             });
//         }

//         return res.status(200).json({
//             status: true,
//             message: "Profile fetched successfully.",
//             user
//         });

//     } catch (err) {
//         return res.status(500).json({
//             status: false,
//             message: err.message || "Unable to fetch profile."
//         });
//     }
// };









// // our team associate 
// export const GetMyTeam = async (req, res) => {
//     try {
//         // Get logged-in associate ID from req.auth
//         const userId = req.auth?.id;

//         if (!userId) {
//             return res.status(401).json({
//                 status: false,
//                 message: "Authentication required."
//             });
//         }

//         // Find logged-in associate
//         const loggedInUser = await User.findById(userId)
//             .select("referralID")
//             .lean();

//         if (!loggedInUser) {
//             return res.status(404).json({
//                 status: false,
//                 message: "Associate not found."
//             });
//         }

//         // Load the associate's full referral tree, one level at a time.
//         const network = [];
//         let parentReferralIDs = loggedInUser.referralID ? [loggedInUser.referralID] : [];
//         const visitedReferralIDs = new Set(parentReferralIDs);

//         while (parentReferralIDs.length > 0) {
//             const children = await User.find({ referredBy: { $in: parentReferralIDs } })
//                 .select("referralID referredBy name relationType relationName gender contact_no email status createdAt")
//                 .sort({ createdAt: -1 })
//                 .lean();
//             const nextLevel = children.filter((member) =>
//                 member.referralID && !visitedReferralIDs.has(member.referralID)
//             );

//             nextLevel.forEach((member) => visitedReferralIDs.add(member.referralID));
//             network.push(...nextLevel);
//             parentReferralIDs = nextLevel.map((member) => member.referralID);
//         }

//         const members = network.filter((member) => member.referredBy === loggedInUser.referralID);

//         return res.status(200).json({
//             status: true,
//             count: members.length,
//             data: members,
//             network
//         });

//     } catch (err) {
//         console.error("GetMyTeam Error:", err);

//         return res.status(500).json({
//             status: false,
//             message: err.message || "Unable to load your team."
//         });
//     }
// };










// // in admin our team
// export const GetAdminTeam = async (req, res) => {
//   try {
//     const adminReferralID = process.env.ADMIN_REFERRAL_ID;

//     const members = await User.find({
//       referredBy: adminReferralID
//     })
//       .select("referralID referredBy name relationType relationName gender contact_no email status createdAt")
//       .sort({ createdAt: -1 })
//       .lean();

//     return res.status(200).json({
//       status: true,
//       count: members.length,
//       data: members
//     });

//   } catch (error) {
//     console.log("Admin Team Error:", error);

//     return res.status(500).json({
//       status: false,
//       message: "Unable to load Admin team"
//     });
//   }
// };

        

import User from "../model/User.js"
import Employee from "../model/Employee.js";
import RankMaster from "../model/rankMaster.js";
import jwt from "jsonwebtoken";
import BusinessHistory from "../model/businessHistory.js";

export const AssociateLogin = async (req, res) => {
    const email = String(req.body?.email ?? "").trim().toLowerCase();
    const password = req.body?.password;
    if (email !== "associate@vnex.com" || password !== "Associate@123") {
        return res.status(401).json({ status: false, message: "Incorrect email or password." });
    }
    if (!process.env.JWT_SECRET) {
        return res.status(500).json({ status: false, message: "Associate login is not configured on the server." });
    }
    const token = jwt.sign({ role: "associate", email }, process.env.JWT_SECRET, { expiresIn: "8h" });
    return res.status(200).json({ status: true, token, associate: { name: "Associate", email } });
};

const associateEditableFields = [
    "name", "relationType", "relationName", "gender", "contact_no", "aadhaar_no", "pan", "email", "photo", "dob",
    "fullAddress", "state", "district", "city", "pincode", "bankAccountNumber", "bankName", "branchName", "accountType",
    "ifscCode", "nomineeName", "nomineeMobile", "nomineeRelation", "nomineeDob", "dateOfOperation",
];
const userDateFields = ["dob", "nomineeDob", "dateOfOperation"];

export const GetAssociateUsers = async (_req, res) => {
    try {
        const users = await User.find({}).select("-password -__v").sort({ createdAt: -1 }).lean();
        return res.status(200).json({ status: true, count: users.length, data: users.map((user) => ({ ...user, id: String(user._id), status: String(user.status || "active").toLowerCase() })) });
    } catch (err) {
        return res.status(500).json({ status: false, message: err.message || "Unable to load users." });
    }
};

export const UpdateAssociateUser = async (req, res) => {
    try {
        const updates = {};
        const editableFields = req.employee ? [...associateEditableFields, "status", "aadhaarPhoto", "panPhoto"] : associateEditableFields;
        for (const field of editableFields) {
            if (Object.hasOwn(req.body ?? {}, field)) {
                const value = req.body[field];
                updates[field] = userDateFields.includes(field) && value === ""
                    ? null
                    : typeof value === "string" ? value.trim() : value;
            }
        }
        if (updates.email) updates.email = updates.email.toLowerCase();
        if (updates.pan) updates.pan = updates.pan.toUpperCase();
        if (updates.ifscCode) updates.ifscCode = updates.ifscCode.toUpperCase();
        if (req.employee && Object.hasOwn(req.body ?? {}, "rank_id")) {
            if (req.body.rank_id === "" || req.body.rank_id === null) {
                updates.rank_id = null;
            } else {
                const rankId = Number(req.body.rank_id);
                if (!Number.isInteger(rankId) || rankId < 1) {
                    return res.status(400).json({ status: false, message: "Invalid rank." });
                }
                const rankExists = await RankMaster.exists({ rank_id: rankId });
                if (!rankExists) {
                    return res.status(400).json({ status: false, message: "Selected rank does not exist." });
                }
                updates.rank_id = rankId;
            }
        }
        if (updates.status) {
            updates.status = String(updates.status).toLowerCase();
            if (!["active", "disabled"].includes(updates.status)) return res.status(400).json({ status: false, message: "Status must be Active or Disabled." });
        }
        const user = await User.findByIdAndUpdate(req.params.id, { $set: updates }, { new: true, runValidators: true }).select("-password -__v").lean();
        if (!user) return res.status(404).json({ status: false, message: "User not found." });
        return res.status(200).json({ status: true, message: "User details updated.", data: { ...user, id: String(user._id), status: user.status || "active" } });
    } catch (err) {
        if (err.code === 11000) return res.status(409).json({ status: false, message: "Email, contact, Aadhaar, or PAN is already in use." });
        return res.status(400).json({ status: false, message: err.message || "Unable to update user." });
    }
};

export const DeleteAssociateUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id).select("_id").lean();
        if (!user) return res.status(404).json({ status: false, message: "User not found." });
        return res.status(200).json({ status: true, message: "User deleted." });
    } catch (err) {
        return res.status(400).json({ status: false, message: err.message || "Unable to delete user." });
    }
};

export const ValidateRegistrationField=async(req,res)=>{
    const {field,value}=req.query;
    const normalizedValue=String(value ?? "").trim();
    const checkableFields=["contact_no","aadhaar_no","pan","email"];

    try{
        if(field === "referralID"){
            const user=await User.findOne({referralID:normalizedValue.toUpperCase()}).select("name referralID").lean();
            return res.status(200).json({valid:Boolean(user),name:user?.name ?? null});
        }

        if(!checkableFields.includes(field) || !normalizedValue){
            return res.status(400).json({message:"Invalid field or value"});
        }

        const query=field === "email"
            ? {$expr:{$eq:[{$toLower:"$email"},normalizedValue.toLowerCase()]}}
            : {[field]:normalizedValue};
        const exists=await User.exists(query);
        return res.status(200).json({available:!exists});
    }catch(err){
        return res.status(500).json({message:err.message});
    }
}

const jwtGenerate = (existingUser) => {
    if (!process.env.JWT_SECRET) {
        throw new Error("JWT_SECRET is not configured");
    }
    return jwt.sign(existingUser, process.env.JWT_SECRET, { expiresIn: "7d" });
}
export const Register=async(req,res)=>{
    const {name,relationType,relationName,gender, contact_no,aadhaar_no,pan, email,password,referralId}=req.body;
try{
let teamOwnerID = null;
const adminReferralID = String(process.env.ADMIN_REFERRAL_ID || "").trim().toUpperCase();
if ((!referralId || !String(referralId).trim()) && !adminReferralID) {
    return res.status(500).json({
        message: "ADMIN_REFERRAL_ID is not configured.",
        status: false,
    });
}
if(referralId != null && String(referralId).trim()){
    const normalizedReferralID = String(referralId).trim().toUpperCase();
    const sponsor = await User.findOne({ referralID: normalizedReferralID })
        .select("referralID referredBy teamOwnerID")
        .lean();
    if(!sponsor){
        return res.status(400).json({
            message:"This is not a valid ReferralID",
            status:false,
            field:"referralId"
        });
    }

    if (sponsor.teamOwnerID) {
        teamOwnerID = sponsor.teamOwnerID;
    } else {
        const adminReferralID = String(process.env.ADMIN_REFERRAL_ID || "").trim().toUpperCase();
        const visitedReferralIDs = new Set();
        let currentSponsor = sponsor;
        teamOwnerID = sponsor.referralID;

        while (currentSponsor?.referralID && !visitedReferralIDs.has(currentSponsor.referralID)) {
            visitedReferralIDs.add(currentSponsor.referralID);
            teamOwnerID = currentSponsor.referralID;
            const parentReferralID = String(currentSponsor.referredBy || "").trim().toUpperCase();
            if (!parentReferralID || parentReferralID === adminReferralID) break;
            currentSponsor = await User.findOne({ referralID: parentReferralID })
                .select("referralID referredBy teamOwnerID")
                .lean();
            if (currentSponsor?.teamOwnerID) {
                teamOwnerID = currentSponsor.teamOwnerID;
                break;
            }
        }
    }
} else if (adminReferralID) {
    teamOwnerID = adminReferralID;
}
const reg=await User.findOne({
    $or:[
        {contact_no},
        {aadhaar_no},
        {pan:String(pan ?? "").trim().toUpperCase()},
        {$expr:{$eq:[{$toLower:"$email"},String(email).trim().toLowerCase()]}}
    ]
})
if(reg){
    const field=reg.contact_no === contact_no
        ? "contact_no"
        : reg.aadhaar_no === aadhaar_no
            ? "aadhaar_no"
            : reg.pan === String(pan ?? "").trim().toUpperCase()
                ? "pan"
                : "email";
    const fieldLabel={contact_no:"Contact number",aadhaar_no:"Aadhaar number",pan:"PAN number",email:"Email address"}[field];
    return res.status(400).json({
        message:`${fieldLabel} is already registered.`,
        status:false,
        field
    })
}
const newReg=await User.create({
    ...req.body,
    referredBy: referralId && String(referralId).trim() ? String(referralId).trim().toUpperCase() : adminReferralID || null,
    teamOwnerID,
});
return res.status(201).json({
    message:"User Created Successfully",
    status:true,
    data:newReg
})
}catch(err){
    return res.status(500).json({
        status:false,
        message:err.message
    })
}
}



export const Login = async (req, res) => {
    try {
        const body = req.body ?? {};
        const associateId = String(body.associateId ?? "").trim().toUpperCase();
        const password = body.password;

        if (!associateId || typeof password !== "string" || !password) {
            return res.status(400).json({ message: "Associate ID and password are required.", status: false });
        }

        const existingUser = await User.findOne({ referralID: associateId }).select("+password");
        if (!existingUser || existingUser.status === "disabled" || !(await existingUser.matchPassword(password))) {
            return res.status(401).json({ message: "Invalid Associate ID or password.", status: false });
        }

        const user = existingUser.toObject();
        delete user.password;
        delete user.__v;
        const token = jwt.sign({ id: existingUser._id, role: "associate" }, process.env.JWT_SECRET, { expiresIn: "7d" });
        return res.status(200).json({ message: "Login successful.", status: true, token, user });
    } catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Unable to sign in.", status: false });
    }
};

export const UpdateProfile = async (req, res) => {
    const editableFields = [
        "name", "relationType", "relationName", "gender", "contact_no", "aadhaar_no", "aadhaarPhoto", "pan", "panPhoto", "email", "photo",
        "dob", "fullAddress", "state", "district", "city", "pincode",
        "bankAccountNumber", "bankName", "branchName", "accountType", "ifscCode",
        "nomineeName", "nomineeMobile", "nomineeRelation", "nomineeDob",
        "dateOfOperation",
    ];

    try {
        const body = req.body ?? {};
        const updates = {};
        for (const field of editableFields) {
            if (!Object.prototype.hasOwnProperty.call(body, field)) continue;
            const rawValue = body[field];
            if (field === "pan" && !String(rawValue ?? "").trim()) continue;
            if (["dob", "nomineeDob", "dateOfOperation"].includes(field) && rawValue === "") {
                updates[field] = null;
            } else if (typeof rawValue === "string") {
                const value = rawValue.trim();
                updates[field] = field === "email" ? value.toLowerCase() : field === "pan" || field === "ifscCode" ? value.toUpperCase() : value;
            } else {
                updates[field] = rawValue;
            }
        }
        if (req.file) {
            updates.photo = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;
        } else if (body.removePhoto === "true") {
            updates.photo = "";
        }

        const requiredTextFields = ["name", "relationName", "contact_no", "aadhaar_no", "pan", "email"];
        for (const field of requiredTextFields) {
            if (Object.prototype.hasOwnProperty.call(updates, field) && !String(updates[field] ?? "").trim()) {
                return res.status(400).json({ status: false, field, message: `${field} is required.` });
            }
        }
        if (updates.contact_no && !/^\d{10}$/.test(updates.contact_no)) {
            return res.status(400).json({ status: false, field: "contact_no", message: "Enter a valid 10-digit contact number." });
        }
        if (updates.aadhaar_no && !/^\d{12}$/.test(updates.aadhaar_no)) {
            return res.status(400).json({ status: false, field: "aadhaar_no", message: "Enter a valid 12-digit Aadhaar number." });
        }
        if (updates.pan && !/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(updates.pan)) {
            return res.status(400).json({ status: false, field: "pan", message: "Enter a valid PAN number." });
        }
        if (updates.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updates.email)) {
            return res.status(400).json({ status: false, field: "email", message: "Enter a valid email address." });
        }

        const duplicateFields = ["contact_no", "aadhaar_no", "pan", "email"];
        const duplicateQueries = duplicateFields.filter((field) => updates[field]).map((field) => (
            field === "email"
                ? { $expr: { $eq: [{ $toLower: "$email" }, updates.email] }}
                :  { [field]: updates[field] }
        ));
        if (duplicateQueries.length) {
            const existingUser = await User.findOne({ _id: { $ne: req.auth.id }, $or: duplicateQueries }).select("contact_no aadhaar_no pan email").lean();
            if (existingUser) {
                const field = duplicateFields.find((key) => updates[key] && (
                    key === "email"
                        ? String(existingUser.email).toLowerCase() === updates.email
                        : existingUser[key] === updates[key]
                ));
                const labels = { contact_no: "Contact number", aadhaar_no: "Aadhaar number", pan: "PAN number", email: "Email address" };
                return res.status(409).json({ status: false, field, message: `${labels[field]} is already registered.` });
            }
        }

        const user = await User.findByIdAndUpdate(req.auth.id, { $set: updates }, {
            new: true,
            runValidators: true,
        }).select("-password").lean();

        if (!user) return res.status(404).json({ status: false, message: "User account not found." });
        return res.status(200).json({ status: true, message: "Profile updated successfully.", user });
    } catch (err) {
        return res.status(400).json({ status: false, message: err.message || "Unable to update profile." });
    }
}


export const GetMembers = async (_req, res) => {
    try {
        const members = await User.find({})
            .select("referralID name relationType relationName gender contact_no email createdAt")
            .sort({ createdAt: -1 })
            .lean();

        return res.status(200).json({ status: true, count: members.length, data: members });
    } catch (err) {
        return res.status(500).json({ status: false, message: err.message || "Unable to load members." });
    }
}
export const getAllData=async(req,res)=>{
    try{
        const gets=await User.find(req.body);
        return res.status(200).json({
            message:"All Data get successfully",
            status:true,
            data:gets
        })

    }catch(err){
        return res.status(500).json({
            message:err.message,
            status:false
        })
    }
}

export const getById=async(req,res)=>{
    try{
const getID= await User.findById(req.params.id);
if(!getID){
    return res.status(404).json({
        message:"Data not exist",
        status:false
    })
}
return res.status(200).json({
    message:"Data get by ID successfully",
    data: getID,
    status:true
})
    }catch(err){
        return res.status(500).json({
            status:false,
            message:err.message
        })
    }
}

export const update=async(req,res)=>{
    try{
const updated=await User.findByIdAndUpdate(req.params.id, req.body,{new:true});
return res.status(201).json({
    message:"data updated successfully",
    data:updated,
    status:true

})
    }catch(err){
        return res.status(500).json({
            status:false,
            message:err.message
        })
    }
}








export const GetProfile = async (req, res) => {
    try {
        const user = await User.findById(req.auth.id)
            .select("-password -__v")
            .lean();

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "User account not found."
            });
        }

        return res.status(200).json({
            status: true,
            message: "Profile fetched successfully.",
            user
        });

    } catch (err) {
        return res.status(500).json({
            status: false,
            message: err.message || "Unable to fetch profile."
        });
    }
};





// Get logged-in associate's own business records
export const GetMyBusiness = async (req, res) => {
    try {
        // Get logged-in associate ID from token
        const associateId = req.auth?.id;

        if (!associateId) {
            return res.status(401).json({
                status: false,
                message: "Authentication required."
            });
        }

        const associate = await User.findById(associateId)
            .select("name referralID referredBy")
            .lean();

        if (!associate) {
            return res.status(404).json({
                status: false,
                message: "Associate account not found.",
            });
        }

        const sponsorReferralID = String(associate.referredBy || "").trim().toUpperCase();
        let sponsor = sponsorReferralID
            ? await User.findOne({ referralID: sponsorReferralID })
                .select("name referralID")
                .lean()
            : null;
        if (!sponsor && sponsorReferralID) {
            const employeeSponsor = await Employee.findOne({ empCode: sponsorReferralID })
                .select("empName empCode")
                .lean();
            if (employeeSponsor) {
                sponsor = {
                    name: employeeSponsor.empName,
                    referralID: employeeSponsor.empCode,
                };
            }
        }

        // Get only this associate's business records
        const businessRecords = await BusinessHistory.find({
            associateID: associateId
        })
            .sort({ businessDate: -1, createdAt: -1 })
            // .select("-excelFileData")
            .lean();

        return res.status(200).json({
            status: true,
            count: businessRecords.length,
            associate: {
                name: associate.name,
                referralID: associate.referralID,
            },
            sponsor: sponsor ? {
                name: sponsor.name,
                referralID: sponsor.referralID,
            } : null,
            data: businessRecords
        });

    } catch (err) {
        console.error("GetMyBusiness Error:", err);

        return res.status(500).json({
            status: false,
            message: err.message || "Unable to load your business records."
        });
    }
};







// our team associate 
export const GetMyTeam = async (req, res) => {
    try {
        // Get logged-in associate ID from req.auth
        const userId = req.auth?.id;

        if (!userId) {
            return res.status(401).json({
                status: false,
                message: "Authentication required."
            });
        }

        // Find logged-in associate
        const loggedInUser = await User.findById(userId)
            .select("referralID")
            .lean();

        if (!loggedInUser) {
            return res.status(404).json({
                status: false,
                message: "Associate not found."
            });
        }

        // Load the associate's full referral tree, one level at a time.
        const network = [];
        let parentReferralIDs = loggedInUser.referralID ? [loggedInUser.referralID] : [];
        const visitedReferralIDs = new Set(parentReferralIDs);

        while (parentReferralIDs.length > 0) {
            const children = await User.find({ referredBy: { $in: parentReferralIDs } })
                .select("referralID referredBy name relationType relationName gender contact_no email status createdAt rank_id")
                .sort({ createdAt: -1 })
                .lean();
            const nextLevel = children.filter((member) =>
                member.referralID && !visitedReferralIDs.has(member.referralID)
            );

            nextLevel.forEach((member) => visitedReferralIDs.add(member.referralID));
            network.push(...nextLevel);
            parentReferralIDs = nextLevel.map((member) => member.referralID);
        }

        const rankIds = [...new Set(network.map((member) => member.rank_id).filter(Number.isInteger))];
        const rankRecords = await RankMaster.find({
            $or: [
                { rank_id: { $in: [...rankIds, 1] } },
                { rankPercentage: 4 },
            ],
        })
            .select("rank_id rankPercentage")
            .lean();
        const rankPercentages = new Map(rankRecords.map((rank) => [rank.rank_id, rank.rankPercentage]));
        const defaultRank = rankRecords.find((rank) => Number(rank.rankPercentage) === 4)
            || await RankMaster.findOne({}).sort({ rank_id: 1 }).select("rank_id rankPercentage").lean();
        const networkWithRanks = network.map((member) => ({
            ...member,
            rankPercentage: rankPercentages.get(member.rank_id) ?? defaultRank?.rankPercentage ?? 4,
        }));
        const members = networkWithRanks.filter((member) => member.referredBy === loggedInUser.referralID);

        return res.status(200).json({
            status: true,
            count: members.length,
            data: members,
            network: networkWithRanks
        });

    } catch (err) {
        console.error("GetMyTeam Error:", err);

        return res.status(500).json({
            status: false,
            message: err.message || "Unable to load your team."
        });
    }
};










// in admin our team
export const GetAdminTeam = async (req, res) => {
  try {
    const adminReferralID = process.env.ADMIN_REFERRAL_ID;

    const members = await User.find({
      referredBy: adminReferralID
    })
      .select("referralID referredBy name relationType relationName gender contact_no email status createdAt")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      status: true,
      count: members.length,
      data: members
    });

  } catch (error) {
    console.log("Admin Team Error:", error);

    return res.status(500).json({
      status: false,
      message: "Unable to load Admin team"
    });
  }
};

