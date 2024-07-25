import nodemailer from 'nodemailer';

// export const transporter = nodemailer.createTransport({
//     host: "smtp.gmail.com",
//     port: 465,
//     secure: true,
//     auth: {
//         user: "csuf.wave.tech@gmail.com",
//         pass: "emul tlji prdu dqmw"
//     },
// });

export const transporter = await nodemailer.createTransport({
    host: "smtp.resend.com",
    port: 465,
    secure: true,
    auth: {
        user: "resend",
        pass: "re_CVCLm3Ca_KPJWWPMNWotWQ5g3Vr9fHt3z"
    },
});