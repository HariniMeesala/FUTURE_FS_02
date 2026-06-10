const express = require("express");
const router = express.Router();

const {
  createLead,
  deleteLead,
  updateLeadStatus,
  searchLeads
} = require("../controllers/leadController");

// GET ALL LEADS (IMPORTANT FOR DASHBOARD)
router.get("/", async (req, res) => {
  const Lead = require("../models/Lead");
  const leads = await Lead.find();
  res.json(leads);
});

router.post("/", createLead);
router.delete("/:id", deleteLead);
router.put("/:id", updateLeadStatus);
router.get("/search", searchLeads);

module.exports = router;