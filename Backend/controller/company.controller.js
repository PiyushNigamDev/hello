
import companyMaster from "../model/companyMaster.js";

// 1. CREATE COMPANY
export const createCompanyMaster = async (req, res) => {
    try {
        const {
            com_name,
            com_logo,
            com_gstno,
            com_address,
            com_pan
        } = req.body;

        // Check required fields
        if (
            !com_name ||
            !com_logo ||
            !com_gstno ||
            !com_address ||
            !com_pan
        ) {
            return res.status(400).json({
                success: false,
                message: "All company fields are required"
            });
        }

        // Check duplicate GST number
        const existCom = await companyMaster.findOne({
            com_gstno: com_gstno.trim().toUpperCase()
        });

        if (existCom) {
            return res.status(409).json({
                success: false,
                message: "Company with this GST number already exists"
            });
        }

        // Create company
        const newCompany = await companyMaster.create({
            com_name,
            com_logo,
            com_gstno,
            com_address,
            com_pan
        });

        return res.status(201).json({
            success: true,
            message: "Company created successfully",
            data: newCompany
        });

    } catch (error) {
        console.error("Create Company Error:", error);

        return res.status(500).json({
            success: false,
            message: error.code === 11000
                ? "Company ID or GST number already exists"
                : error.message
        });
    }
};


// 2. UPDATE COMPANY
export const updateCompanyMaster = async (req, res) => {
    try {
        const { id } = req.params;

        const {
            com_name,
            com_logo,
            com_gstno,
            com_address,
            com_pan
        } = req.body;

        // Find company
        const existCom = await companyMaster.findById(id);

        if (!existCom) {
            return res.status(404).json({
                success: false,
                message: "Company not found"
            });
        }

        // Check duplicate GST number
        if (com_gstno) {
            const duplicateGST = await companyMaster.findOne({
                com_gstno: com_gstno.trim().toUpperCase(),
                _id: { $ne: id }
            });

            if (duplicateGST) {
                return res.status(409).json({
                    success: false,
                    message: "This GST number is already used by another company"
                });
            }
        }

        // Update only provided fields
        if (com_name !== undefined) existCom.com_name = com_name;
        if (com_logo !== undefined) existCom.com_logo = com_logo;
        if (com_gstno !== undefined) existCom.com_gstno = com_gstno;
        if (com_address !== undefined) existCom.com_address = com_address;
        if (com_pan !== undefined) existCom.com_pan = com_pan;

        const updatedCompany = await existCom.save();

        return res.status(200).json({
            success: true,
            message: "Company updated successfully",
            data: updatedCompany
        });

    } catch (error) {
        console.error("Update Company Error:", error);

        return res.status(500).json({
            success: false,
            message: error.code === 11000
                ? "Duplicate company information"
                : error.message
        });
    }
};


// 3. GET ALL COMPANIES
export const getCompanyMaster = async (req, res) => {
    try {
        const companies = await companyMaster.find().sort({
            createdAt: -1
        });

        return res.status(200).json({
            success: true,
            message: "Companies fetched successfully",
            total: companies.length,
            data: companies
        });

    } catch (error) {
        console.error("Get Companies Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};


// 4. GET COMPANY BY ID
export const getCompanyMasterByID = async (req, res) => {
    try {
        const { id } = req.params;

        const company = await companyMaster.findById(id);

        if (!company) {
            return res.status(404).json({
                success: false,
                message: "Company not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Company fetched successfully",
            data: company
        });

    } catch (error) {
        console.error("Get Company By ID Error:", error);

        return res.status(500).json({
            success: false,
            message: error.message
        });
    }
};
