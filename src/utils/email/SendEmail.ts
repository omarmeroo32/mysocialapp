import nodemailer from "nodemailer";
import { emailPass, emailUser } from "../../config";




export const sendEmail = async ({ to, subject, html }: { to: string, subject: string, html: string }) => {


    const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
            user: emailUser,
            pass: emailPass
        }
    });

    const info = await transporter.sendMail({
        from: `"sarahaApp" <${emailUser}>`,
        to,
        subject,
        html
    });

    return info;
};