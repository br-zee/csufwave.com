import { supabase } from '$lib/supabaseClient.js';
import { transporter } from '$lib/utils/transporter.js';
import { redirect, fail } from '@sveltejs/kit';
import bcrypt from 'bcrypt';

const saltRounds = 10;

export async function load({ cookies, url }) {
    const success = url.searchParams.get('email-change-success');

    if (success != null && success) {
        return { emailChanged: true };
    }

    const sessionId = cookies.get('sessionId');
    const token = url.searchParams.get('token');

    if (sessionId != undefined) {
        const { error: firstError } = await supabase.from('users').select(`
            userid, uuid
        `).eq('uuid', sessionId);

        if (firstError) {
            // console.error('Error fetching data', firstError);
            cookies.delete('sessionId', { path: '/'} );
            throw redirect(303, '/login');
        }
    }

    if (token != null) {
        const { data, error: secondError } = await supabase.from('tokens').select(`
            uid, email
        `).eq('token', token);
        if (secondError) { return secondError; }
        if (data.length < 1) { throw redirect(303, '/') }
    
        const uid = data[0]['uid'];
        const newEmail = data[0]['email'];

        const { error: thirdError } = await supabase.from('users').update( {email: newEmail} ).eq('userid', uid);
        if (thirdError) { return thirdError; }
        
        const { error: fourthError } = await supabase.from('tokens').delete().eq('uid', uid);
        if (fourthError) { return fourthError; }
        
        throw redirect(303, '/profile/options?email-change-success=true')
    }
}


export const actions = {
    change_password: async ({ request, cookies }) => {
        const formData = await request.formData();
        const pw_first = formData.get('new_password');
        const pw_second = formData.get('new_password_confirm');

        let id = cookies.get('sessionId');

        const data = await getSessionID(id);
        if (data == false) { throw redirect(303, '/'); }

        if (pw_first == '' && pw_second == '') {
            return fail(400, {empty_input: true})
        }
        if (pw_first != pw_second) {
            return fail(400, {do_not_match: true})
        }
 
        const hash = bcrypt.hashSync(pw_first, saltRounds);
        
        const { error } = await supabase.from('users').update({ pass: hash }).eq('uuid', id);
        if (error) {
            return error;
        }
        return {success: true}
    },
    change_email: async ({ request, cookies} ) => {

        const formData = await request.formData();
        const email = formData.get('new_email');
        if (email == '') { return { blank: true } }
        const uuid = cookies.get('sessionId');

        const { data:db_email, error:readError } = await supabase.from('users').select('email').eq('email', email);
        if (readError) { /*console.log(readError);*/ return readError;}
        if (db_email.length > 0) { return { email_exists: true } }

        const { data:userid, error:readError2 } = await supabase.from('users').select('userid').eq('uuid', uuid);
        if (readError2) { /*console.log(readError2);*/ return readError2; }
        const user = userid[0]['userid']

        const token = bcrypt.hashSync(email, saltRounds);

        const { data:userFound, error:readError3 } = await supabase.from('tokens').select('uid').eq('uid', user);
        if (readError3) { console.log(readError3); return readError3; }
        if (userFound.length > 0) { const {deleteError} = await supabase.from('tokens').delete().eq('uid', user) }

        const { error:writeError } = await supabase.from('tokens').insert({ uid: user, token: token, email: email })
        if (writeError) { console.log(writeError); return writeError; }

        transporter.sendMail({
            to: email, 
            from: '"CSUF W.A.V.E. WebTech" <csuf.wave.tech@gmail.com>',
            subject: "Email Change Request",
            html: 
            `
            <div style="display: flex; flex-wrap: wrap; width: 100%;">
                <div style="margin: auto; width: 400px; padding: 15px; background: rgb(227,241,254); border: 3px solid rgb(190,224,253);">
                    <div style="margin: 20px 147px;"><img src="cid:csuf.wave.tech@gmail.com" style="max-width: 100px;"/></div>
                    <p style="text-align: center; max-width: 300px; margin: auto;">
                        You have made a request to change your email for user:
                        <br />  
                        <b style="font-size: 1.1rem;">${user}</b>
                    </p> 
                    <br />
                    <p style="font-size: 1.2rem; text-align: center; margin: 0;">
                        <b>Click this link to confirm your email:</b>
                    </p> 
                    <br />
                    <a href="http://csufwave.com/profile/options?token=${token}" style="font-size: 1.2rem; margin: 20px 125px;">
                        <button style="margin: 10px 0; padding: 10px 25px; background: white; border: none;">Reset password</button>
                    </a> 
                    <br />
                </div>
            </div>
            `,
            attachments: [{
                filename: 'favicon.png',
                path: './static/favicon.png',
                cid: 'csuf.wave.tech@gmail.com'
            }],
        }).then(() => {
            // console.log("email sent");
        }).catch(err => {
            console.error(err);
        });
        return { email_sent: true }
    }
}


async function getSessionID(id) {
    const { data, error } = await supabase.from('users')
    .select(`
        uuid
    `)
    .eq('uuid', id);

    if (error) {
        // console.error('Error fetching data', error);
        return false;
    }
    return {
        users: data ?? [],
    };
}