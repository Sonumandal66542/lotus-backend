// Controller/quoteController.js
const asyncHandler = require("../Middlewares/asyncHandler");
const Quote = require("../Model/quoteModel");
const nodemailer = require("nodemailer");

module.exports.postQuote = asyncHandler(async (req, res) => {
  try {
    const quote = await Quote.create(req.body);

    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    const mailOptions = {
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: "New Quote Request",
      html: `
        <h2>New Quote Request</h2>
        <p><b>Name:</b> ${req.body.firstName} ${req.body.lastName}</p>
        <p><b>Email:</b> ${req.body.email}</p>
        <p><b>Phone:</b> ${req.body.phone}</p>

        <h3>Details</h3>
        <p><b>Type:</b> ${req.body.type}</p>
        <p><b>Start Date:</b> ${req.body.startDate}</p>
        <p><b>City:</b> ${req.body.city}</p>

        <p><b>Message:</b> ${req.body.message}</p>
      `,
    };

    transporter.sendMail(mailOptions).catch(err => {
      console.error("Email failed:", err);
    });

    res.status(201).json({
      success: true,
      message: "Quote submitted successfully",
      data: quote,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
});