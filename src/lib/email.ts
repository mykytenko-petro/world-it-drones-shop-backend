import nodemailer from "nodemailer"
import jwt from "jsonwebtoken"

export function createEmailFabric(){
  const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
      user: process.env["SMTP_USER"],
      pass: process.env["SMTP_PASS"],
    },
  });

  const frontendUrl = "http://localhost:5173"

  async function sendVerificationEmail(to: string, verificationToken: string){
    const modifiedEmail = to.trim().toLowerCase()
    const verifyUrl = `${frontendUrl}/auth/verify-email?token=${encodeURIComponent(verificationToken)}`

    const info = await transporter.sendMail({
        to: modifiedEmail,
        subject: "Пiдтвердження email",
        text: `Для пiдтвердження пошти перейдiть по посиланню: ${verifyUrl}`
    })

    return {
        test: info,
        verificationToken,
        verifyUrl
    }
}
}