
 import nodemailer from "nodemailer"
import { emailTemplate } from "./emailTemplate.js";
   
const transporter = nodemailer.createTransport({
  service: "gmail",

  auth: {
    user: "shahdelboshy77@gmail.com",
    pass: "ajpy dktk anjd ejud",
  },
  tls:{
     rejectUnauthorized:false
  }
});

export const sendMail = async (email,token) => {

  const info = await transporter.sendMail({
    from: '"shahdNTI" <shahdelboshy77@gmail.com>',

    to: email,

    subject: "Hello ✔",
    text: "Hello world?", 
    html: emailTemplate(token), 
  });

  console.log("Message sent:", info.messageId);
}
