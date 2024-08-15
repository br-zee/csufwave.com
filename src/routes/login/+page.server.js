import { supabase } from '$lib/supabaseClient.js';
import { transporter } from '$lib/transporter.js';
import { fail, redirect } from '@sveltejs/kit';
import { createSession } from '$lib/store/sessionStore.js';
import bcrypt from 'bcrypt';
import nodemailer from 'nodemailer';

export const actions = {
    login: async ({ request, cookies }) => {
        const formData = await request.formData();
        const form_username = formData.get('user');
        const form_password = formData.get('pass');

        let db_password;

        if (form_username != '') {
            const data = await getSupabaseData(form_username);
            try {
                db_password = data['users'][0]['pass'];
    
                // console.log("first try\n", "dbpass:", db_password); console.log("formpass:", form_password);
            }
            catch(err) {
                // console.log(err);
                db_password = ''

                // console.log("catch\n", "dbpass:", db_password); console.log("formpass:", form_password);
            }

            const match = bcrypt.compareSync(form_password, db_password);

            if (match && db_password != '') {
                const { id } = await createSession(form_username, db_password);
                cookies.set('sessionId', id, {
                    httpOnly: true,
                    sameSite: 'strict',
                    secure: false,
                    path: '/',
                    maxAge: 60 * 60 * 24 * 7
                });
                const { error } = await supabase.from('users').update({ uuid: id }).eq('userid', form_username);
                if (error) {
                    return error;
                }
                throw redirect(303, '/profile');
            }
            else {  
                return fail(400, {form_username, incorrect: true});
            }
        }
        else {
            return fail(400, {form_username, incorrect: true});
        }
        // return {user};  
    },

    send_reset_link: async ({ request, cookies }) => {
        const formData = await request.formData();
        const email = formData.get('reset-email');
        if (email.trim() == '') { return {emailNotFound: true}; }

        const data = await findEmail(email);
        if (await data == false) {
            // console.log(await findEmail());
            return { emailFailedtoSend: true }
        }
        const user = data['users'][0]['userid'];
        
        const { id } = await createSession(email);
        const { error } = await supabase.from('users').update({ uuid: id }).eq('email', email);
        if (error) { return error; }

        const info = await sendEmail(email, user, id);      
        return { emailSent: true }
    }
};

async function getSupabaseData(form_user) {
    const { data, error } = await supabase.from('users')
    .select(`
        userid, pass
    `)
    .eq('userid', form_user);

    if (error) {
        console.error('Error fetching data', error);
        return;
    }
    return {
        users: data ?? [],
    };
}

async function findEmail(email) {
    const { data, error } = await supabase.from('users')
    .select(`
        userid, email    
    `)
    .eq('email', email);

    if (error) {console.error('error fetching data', error); return;}
    if (data.length <= 0) { return false; }
    return {
        users: data ?? [],
    };
}

async function sendEmail(email, user, id) {
    try {

        const transporter = nodemailer.createTransport({
            host: 'smtp.resend.com',
            secure: true,
            port: 465,
            auth: {
                user: 'resend',
                pass: 're_CVCLm3Ca_KPJWWPMNWotWQ5g3Vr9fHt3z',
            },
        });

        // await new Promise((resolve, reject) => {
        //     // verify connection configuration
        //     transporter.verify(function (error, success) {
        //         if (error) {
        //             console.log(error);
        //             reject(error);
        //         } else {
        //             console.log("Server is ready to take our messages");
        //             resolve(success);
        //         }
        //     });
        // });

        const mailData = {
            from: '"CSUF W.A.V.E. WebTech" <tech@csufwave.com>',
            to: email,
            subject: "Password Reset Request",
            html: 
            `
            <div style="display: flex; flex-wrap: wrap; width: 100%;">
                <div style="margin: auto; width: 400px; padding: 15px; background: rgb(227,241,254); border: 3px solid rgb(190,224,253);">
                    <div style="margin: 20px 147px;"><img src="cid:csuf.wave.tech@gmail.com" style="max-width: 100px;"/></div>
                    <p style="text-align: center; max-width: 300px; margin: auto;">
                        You are seeing this email because you recently requested to change your password for user 
                        <br />  
                        <b style="font-size: 1.1rem;">${user}</b>
                    </p> 
                    <br />
                    <p style="font-size: 1.2rem; text-align: center; margin: 0;">
                        <b>Click this link to reset your password:</b>
                    </p> 
                    <br />
                    <a href="https://csufwave.com/profile/reset_password?id=${id}" style="font-size: 1.2rem; margin: 20px 125px;">
                        <button style="margin: 10px 0; padding: 10px 25px; background: white; border: none;">Reset password</button>
                    </a> 
                    <br />
                </div>
            </div>
            `,
            attachments: [{
                filename: 'favicon.png',
                path: './static/favicon.png',
                cid: 'tech@csufwave.com'
            }],
        }

        const email_info = await transporter.sendMail({
            from: 'tech@csufwave.com',
            to: 'brianzee2004@gmail.com',
            subject: 'test',
            html: '<h1>test</h1>',
        });

        // let email_info;
        // await new Promise((resolve, reject) => {
        //     email_info = transporter.sendMail(mailData, (err, info) => {
        //         if (err) {
        //             console.error(err);
        //             reject(err);
        //         }
        //         else {
        //             console.log(info);
        //             resolve(info);
        //         }
        //     })
        // })

        // res.status(200).json({ status: "OK" });
        
        // console.log('Email sent', email_info.messageId);
        return email_info;
    }
    catch(err) {
        console.error(err);
    }
}