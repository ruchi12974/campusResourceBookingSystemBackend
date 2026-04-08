import express from "express";
import { getResources,
   getResourceById,
  deleteResource,
  updateResource,
  createResource,
  searchResources,
  filterResources,
  sortResources,
} from "../controllers/resource.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();


router.get("/search", protect, searchResources);
router.get("/filter",protect, filterResources);
router.get("/sort", protect, sortResources);

router.get("/", getResources);
router.post("/", protect, createResource);

router.get("/:id", protect, getResourceById);
router.put("/:id/update", protect, updateResource);
router.delete("/:id", protect, deleteResource);


export default router;
