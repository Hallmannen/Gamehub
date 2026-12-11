import {form, query} from "$app/server"
import * as v from "valibot"

import { getRequestEvent } from '$app/server';
import { redirect } from "@sveltejs/kit";
import { db } from "../../prisma/db";
import { verifyPassword } from "#lib/server/password.ts";


export const login = form(
v.object({
    password: v.pipe(v.string(), v.nonEmpty()),
    username: v.pipe(v.string(), v.nonEmpty()),

}),
    async ({password, username}) => {
        const { cookies } = getRequestEvent();
        const user = await db.orm.public.User.where({ username }).first();

        if (!user || !verifyPassword(password, user.passwordHash)) {
        return { error: "fel användarnamn eller lösenord" };
        }
        cookies.set('inloggning', 'a-value', { path: '/', httpOnly: true });
        redirect(303, "/")
    },
    
);
