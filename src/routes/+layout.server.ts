import { redirect } from '@sveltejs/kit';
import type { LayoutServerLoad } from './$types';
import { db } from '../prisma/db';
export const load: LayoutServerLoad = async ({ cookies, url }) => {
const value = cookies.get('inloggning');


if (value != "a-value"){
    if (url.pathname != "/Inloggning" && url.pathname != "/Registrering"){
    redirect(303, "/Inloggning")
    }
}}
