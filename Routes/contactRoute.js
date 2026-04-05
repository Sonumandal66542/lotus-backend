const router = require("express").Router();
const Contact = require("../Controller/contactController");

// ✅ CREATE + EMAIL
router.post("/contact-user", Contact.Post_Contact);

// ✅ READ
router.get("/contact", Contact.get_Contact);
router.get("/contact/:id", Contact.getSingle_Contact);

// ✅ UPDATE
router.put("/contact/:id", Contact.update_Contact);

// ✅ DELETE
router.delete("/contact/:id", Contact.delete_Contact);

module.exports = router;