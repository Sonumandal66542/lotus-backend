const mongoose = require("mongoose");
const contactSchema = new mongoose.Schema({
  firstname: {
    type: String,
    required: [true, "firstname is required"],
    trim: true,
  },
   lastname: {
    type: String,
    required: [true, "lastname is required"],
    trim: true,
  },
  phonenumber: {
    type: Number,
    required: [true, "phonenumber is required"],
    trim: true,
  },
  email: {
    type: String,
    required: [true, "email is required"],
    trim: true,
  },
  message: {
    type: String,
    required: [true, "message is required"],
    trim: true,
  },
});

module.exports = mongoose.model("ContactModel", contactSchema);


// {
//     "firstname": "ewfetest",
//     "lastname": "teefst",
//     "phonenumber": "12323",
//     "email": "teset@gmail.com",
//     "message": "teest"
// }