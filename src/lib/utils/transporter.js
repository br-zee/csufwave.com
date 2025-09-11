import nodemailer from 'nodemailer';
import { RESEND_PASS } from '$env/static/private'

// export const transporter = nodemailer.createTransport({
//     host: "smtp.gmail.com",
//     port: 465,
//     secure: true,
//     auth: {
//         user: "csuf.wave.tech@gmail.com",
//         pass: "emul tlji prdu dqmw"
//     },
// });


// Resend SMTP config
// Allows sending emails via secure SMTP
export const transporter = nodemailer.createTransport({
    host: "smtp.resend.com",
    port: 465,
    secure: true,
    auth: {
        user: "resend",
        pass: RESEND_PASS
    },
});