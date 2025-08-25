import dotenv from "dotenv"
dotenv.config()
import nodemailer from "nodemailer"

// Create a test account or replace with real credentials.
const transporter = nodemailer.createTransport({
  service: "gmail",
  port: 465,
  secure: false, // true for 465, false for other ports
  auth: {
    user: process.env.GMAIL,
    pass: process.env.GMAIL_PASS,
  },
});

export const sendMail = async(to,otp)=>{
    transporter.sendMail({
        from:process.env.GMAIL,
        to:to,
        subject:"reset your password",
        html: `<b> ${otp} it expires in 5 minutes </b>`
    })
}