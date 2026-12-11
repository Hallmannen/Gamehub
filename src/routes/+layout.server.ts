import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';
import { db } from '../prisma/db';
export const load: LayoutServerLoad = async ({ cookies, url }) => {
const value = cookies.get('inloggning');
const user_id = cookies.get("user_id");

if (user_id){
    let user = await db.orm.public.User.where({id:user_id}).first()
    if (user == null && url.pathname != "/Inloggning" && url.pathname != "/Registrering"){
    redirect(303, "/Inloggning")
    }
    return { username: user?.username};
}
else if (url.pathname != "/Inloggning" && url.pathname != "/Registrering"){
    redirect(303, "/Inloggning")}}
