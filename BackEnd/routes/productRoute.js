const express = require("express");
const { createProduct, getAllProducts,deleteProduct,updateProduct,getAllProductsOfUser,verifyAndAddCommissionInProductByAdmin ,getAllProductsByAdmin,deleteProductsByAdmin,getProduct,getAllSoldProducts, getWonProducts, updateProductVerification, downloadCourtWarrant} = require("../controllers/productController");
const { protect, isSeller, isAdmin } = require("../middleware/authmiddleware");
const { upload } = require("../utils/fileUpload");
const router = express.Router();

router.post(
    "/",
    protect,
    isSeller,
    upload.fields([
      { name: "image", maxCount: 1 }, // Accept a single file for "image"
      { name: "courtWarrant", maxCount: 1 }, // Accept a single file for "courtWarrant"
    ]),
    createProduct
  );
  
router.get("/" ,  getAllProducts);
router.get("/sold" ,  getAllSoldProducts);
router.get("/won-products", protect, getWonProducts);
router.get("/user" ,protect,  getAllProductsOfUser);

router.get("/:id" ,  getProduct);
router.get("/warrant/:filePath", downloadCourtWarrant);

router.delete("/:id" , protect,   deleteProduct);
router.put("/:id" , protect, isSeller,upload.single("image"), updateProduct);
router.put("/verify/:id", updateProductVerification);

//only access for admin user
router.patch("/admin/product-verified/:id" , protect, isAdmin,upload.single("image"), verifyAndAddCommissionInProductByAdmin);
router.get("/admin/product" , protect, isAdmin,upload.single("image"), getAllProductsByAdmin);
router.delete("/admin/product" , protect, isAdmin,upload.single("image"), deleteProductsByAdmin);
module.exports = router;