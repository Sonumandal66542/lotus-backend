const asyncHandler = require("../Middlewares/asyncHandler");
const Contact = require("../Model/contactModel");
const nodemailer = require("nodemailer");

// ✅ CREATE CONTACT + SEND EMAIL
module.exports.Post_Contact = asyncHandler(async (req, res) => {
  const { firstname, lastname, email, phonenumber, message } = req.body;

  try {
    // ✅ 1. Save to DB
    const newContact = new Contact({
      firstname,
      lastname,
      email,
      phonenumber,
      message,
    });

    const insertContact = await newContact.save();

    // ✅ 2. Setup transporter
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER, // from .env
        pass: process.env.EMAIL_PASS, // app password
      },
    });

    // ✅ 3. Email content
    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New Contact Form Submission",
      html: `
        <h2>New Contact Message</h2>
        <p><b>Name:</b> ${firstname} ${lastname}</p>
        <p><b>Email:</b> ${email}</p>
        <p><b>Phone:</b> ${phonenumber}</p>
        <p><b>Message:</b><br/> ${message}</p>
      `,
    };

    // ✅ 4. Send email (non-blocking safer approach)
    transporter.sendMail(mailOptions).catch((err) => {
      console.error("Email sending failed:", err);
    });

    // ✅ 5. Response
    res.status(201).json({
      success: true,
      message: "Contact saved successfully (email triggered)",
      data: insertContact,
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: "Failed to save contact",
      error: error.message,
    });
  }
});


// ✅ GET ALL CONTACTS
module.exports.get_Contact = async (req, res) => {
  try {
    const getContact = await Contact.find({});
    res.json(getContact);
  } catch (error) {
    res.status(400).json(error);
  }
};


// ✅ GET SINGLE CONTACT
module.exports.getSingle_Contact = async (req, res) => {
  try {
    const contact = await Contact.findById(req.params.id);
    res.status(200).json({
      success: true,
      contact,
    });
  } catch (error) {
    res.status(400).json(error);
  }
};


// ✅ UPDATE CONTACT
module.exports.update_Contact = async (req, res) => {
  try {
    const _id = req.params.id;
    const updateContact = await Contact.findByIdAndUpdate(_id, req.body, {
      new: true,
    });
    res.json(updateContact);
  } catch (error) {
    res.status(500).json(error);
    console.log(error);
  }
};


// ✅ DELETE CONTACT
module.exports.delete_Contact = async (req, res) => {
  try {
    const _id = req.params.id;
    const deleteContact = await Contact.findByIdAndDelete(_id);
    res.json(deleteContact);
  } catch (error) {
    res.status(500).json(error);
    console.log(error);
  }
};