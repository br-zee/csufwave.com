import { supabase } from '$lib/supabaseClient.js';
import { fail, redirect } from '@sveltejs/kit';
import { createSession } from '$lib/store/sessionStore.js';
import bcrypt from 'bcrypt';

// import { transporter } from '$lib/transporter.js';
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

        // <center> <img src="https://drive.usercontent.google.com/download?id=19eHwLHXMf3fgehPZTQWot_69ORvg4Dum" alt="csuf_wave_logo.png" class="center" style="width: 100px; height: 100px;" /> </center>
        const mailData = 
            `
            <div style="display: flex; flex-wrap: wrap; width: 100%;">
                <div style="margin: auto; width: 400px; padding: 15px; background: rgb(227,241,254); border: 3px solid rgb(190,224,253);">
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

                    <center>
                    <a href='https://csufwave.com/reset_password?id=${id}' style="font-size: 1.2rem;" align="center" class="center">
                        <button style="margin: auto; padding: 10px 25px; background: white; border: none;">Reset password</button>
                    </a> 
                    </center>

                    <br />
                </div>
            </div>
            `;

        const email_info = await transporter.sendMail({
            from: '"CSUF WAVE WebTech" <tech@csufwave.com>',
            to: email,
            subject: 'Password Reset Request',
            html: mailData,
            // attachments: [
            //     {
            //     filename: 'favicon.png',
            //     path: './static/favicon.png',
            //     cid: 'csufwave_tech@csufwave.com',
            //     }
            // ],
        });

        console.log('Email sent', email_info.messageId);
        return email_info;
    }
    catch(err) {
        console.error(err);
    }
}