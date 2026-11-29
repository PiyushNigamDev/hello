import express from "express";
import { AssociateLogin, DeleteAssociateUser, GetAssociateUsers,GetMyTeam , GetMembers, GetProfile, Login, Register, UpdateAssociateUser, UpdateProfile, ValidateRegistrationField, GetAdminTeam 
  , GetMyBusiness
 } from "../controller/user.controller.js";
import { employeeLogin, empRegister, getEmployeeById, getEmployees, getMyEmployeeProfile, updateEmployee} from "../controller/employee.controller.js";
import { CreateRank, GetAllRanks, UpdateRank } from "../controller/rankMaster.controller.js";
import { Create as CreateCategory, GetAll as GetAllCategories, Update as UpdateCategory } from "../controller/CategoryMaster.controller.js";
import { Create as CreateSubCategory, GetAll as GetAllSubCategories, Update as UpdateSubCategory } from "../controller/SubCategory.controller.js";
import { CreateBrand, GetAllBrands, UpdateBrand } from "../controller/brand.controller.js";
import { GetStoreCategories, GetStoreProducts, GetStoreSubCategories } from "../controller/storeCatalog.controller.js";
import { CreateProduct, GetAllProducts, GetSingleProduct, UpdateProduct } from "../controller/productCatelog.controller.js";
import {
  createBusinessHistory,
  getAllBusinessHistory,
  updateBusinessHistory,
  getBusinessHistoryById,
  ImportBusinessHistory,
} from "../controller/businessHistroy.controller.js";
import { requireAssociate, requireAuth, requireEmployee } from "../middleware/auth.middleware.js";
import upload from "../middleware/multer.js";
import excelUpload from "../middleware/excelUpload.js";
import {
    createCompanyMaster,
    updateCompanyMaster,
    getCompanyMaster,
    getCompanyMasterByID
} from "../controller/company.controller.js";

const router = express.Router();



router.post(
  "/admin/business-history/import",
  requireEmployee(1),
  excelUpload.single("file"),
  ImportBusinessHistory
);



// Public shopping catalog
router.get("/catalog/categories", GetStoreCategories);
router.get("/catalog/subcategories", GetStoreSubCategories);
router.get("/catalog/products", GetStoreProducts);



router.get("/validate", ValidateRegistrationField);
router.post("/", Register);

// Employees (Admin only)
router.get("/employees", requireEmployee(1), getEmployees);
router.get("/staff/profile", requireEmployee(4), getMyEmployeeProfile);
router.get("/manager/profile", requireEmployee(3), getMyEmployeeProfile);
router.get("/admin/associates", requireEmployee(1), GetAssociateUsers);
router.put("/admin/associates/:id", requireEmployee(1), UpdateAssociateUser);

// // business Histroy
// router.post("/admin/business-history", requireEmployee(1), createBusinessHistory);
// router.get("/admin/business-history", requireEmployee(1), getAllBusinessHistory);
// router.put("/admin/business-history/:id", requireEmployee(1), updateBusinessHistory);
// Business History
router.post(
  "/admin/business-history",
  requireEmployee(1),
  createBusinessHistory
);

router.get(
  "/admin/business-history",
  requireEmployee(1),
  getAllBusinessHistory
);

router.get(
  "/admin/business-history/:id",
  requireEmployee(1),
  getBusinessHistoryById
);

router.put(
  "/admin/business-history/:id",
  requireEmployee(1),
  updateBusinessHistory
);











// rank
router.get("/admin/ranks", requireEmployee(1), GetAllRanks);
router.post("/admin/ranks", requireEmployee(1), CreateRank);
router.put("/admin/ranks/:id", requireEmployee(1), UpdateRank);
// categories
router.get("/admin/categories", requireEmployee(1), GetAllCategories);
router.post("/admin/categories", requireEmployee(1), CreateCategory);
router.put("/admin/categories/:id", requireEmployee(1), UpdateCategory);
// brands
router.get("/admin/brands", requireEmployee(1), GetAllBrands);
router.post("/admin/brands", requireEmployee(1), CreateBrand);
router.put("/admin/brands/:id", requireEmployee(1), UpdateBrand);
// subcategories
router.get("/admin/subcategories", requireEmployee(1), GetAllSubCategories);
router.post("/admin/subcategories", requireEmployee(1), CreateSubCategory);
router.put("/admin/subcategories/:id", requireEmployee(1), UpdateSubCategory);
// products
router.get("/admin/products", requireEmployee(1), GetAllProducts);
router.post("/admin/products", requireEmployee(1), upload.array("images", 3), CreateProduct);
router.get("/admin/products/:id", requireEmployee(1), GetSingleProduct);
router.put("/admin/products/:id", requireEmployee(1), upload.array("images", 3), UpdateProduct);


router.get("/employees/:id", requireEmployee(1), getEmployeeById);
router.post("/employees/register", requireEmployee(1), upload.single("photo"), empRegister);
router.put("/employees/:id", requireEmployee(1), upload.single("photo"), updateEmployee);

router.post("/log", Login);

// Associates
router.get("/associate/users", requireAuth, requireAssociate, GetAssociateUsers);
router.get("/associate/my-business", requireAuth, requireAssociate, GetMyBusiness);


router.put("/associate/users/:id", requireAuth, requireAssociate, UpdateAssociateUser);
router.delete("/associate/users/:id", requireAuth, requireAssociate, DeleteAssociateUser);

router.get("/members", requireAuth, GetMembers);
router.get("/profile", requireAuth, GetProfile);
router.patch("/profile", requireAuth, upload.single("photoFile"), UpdateProfile);

router.post("/employee/login", employeeLogin);
// Keep the plural endpoint available for clients still using the older URL.
router.post("/employees/login", employeeLogin);





// Associate: Get only their referred members
router.get("/my-team", requireAuth, requireAssociate, GetMyTeam);


// admin 

router.get("/admin/my-team", requireEmployee(1), GetAdminTeam);



// company router
router.post("/company", createCompanyMaster);

router.put("/company/:id", updateCompanyMaster);

router.get("/company", getCompanyMaster);

router.get("/company/:id", getCompanyMasterByID);
 
export default router;
