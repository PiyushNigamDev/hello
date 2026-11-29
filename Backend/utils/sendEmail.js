import nodemailer from "nodemailer";

export const sendEmail = async (to, subject, html) => {
    const emailUser = process.env.EMAIL_USER;
    const emailPass = process.env.EMAIL_PASS;

    // Check email credentials
    if (!emailUser || !emailPass) {
        throw new Error("EMAIL_USER or EMAIL_PASS is missing from .env");
    }

    // Create transporter when sending email
    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: emailUser,
            pass: emailPass
        }
    });

    // Send email
    return transporter.sendMail({
        from: `"VNEX India" <${emailUser}>`,
        to,
        subject,
        html
    });
};