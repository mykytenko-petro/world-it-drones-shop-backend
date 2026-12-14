import nodemailer from "nodemailer"

const transporter = nodemailer.createTransport({
  host: "smtp.gmail.com",
  port: 587,
  secure: false,
  auth: {
    user: process.env["SMTP_USER"],
    pass: process.env["SMTP_PASS"],
  },
});

export async function sendEmail(to: string){
    const info = await transporter.sendMail({
        subject: "Test subject",
        text: "test text"
    })
    return {
        test: info
    }
}