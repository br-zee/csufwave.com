import nodemailer from 'nodemailer';

export const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 465,
    secure: true,
    auth: {
        user: "csuf.wave.tech@gmail.com",
        pass: "emul tlji prdu dqmw"
    },
});