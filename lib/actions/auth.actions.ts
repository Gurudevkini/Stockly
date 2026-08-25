'use server';

import {auth} from "@/lib/better-auth/auth";
import {inngest} from "@/lib/inngest/client";
import {headers} from "next/headers";

export const signUpWithEmail = async ({ email, password, fullName, country, investmentGoals, riskTolerance, preferredIndustry }: SignUpFormData) => {
    try {
        const response = await auth.api.signUpEmail({ body: { email, password, name: fullName } })

        if(response) {
            await inngest.send({
                name: 'app/user.created',
                data: { email, name: fullName, country, investmentGoals, riskTolerance, preferredIndustry }
            })
        }

        return { success: true, data: response }
    } catch (e: any) {
        console.log('Sign up failed', e)
        const errorMessage = e?.body?.message || e?.message || 'Sign up failed'
        return { success: false, error: errorMessage }
    }
}

export const signInWithEmail = async ({ email, password }: SignInFormData) => {
    try {
        const response = await auth.api.signInEmail({ body: { email, password } })

        return { success: true, data: response }
    } catch (e: any) {
        console.log('Sign in failed', e)
        const errorMessage = e?.body?.message || e?.message || 'Sign in failed'
        return { success: false, error: errorMessage }
    }
}

export const signOut = async () => {
    try {
        await auth.api.signOut({ headers: await headers() });
    } catch (e: any) {
        console.log('Sign out failed', e)
        const errorMessage = e?.body?.message || e?.message || 'Sign out failed'
        return { success: false, error: errorMessage }
    }
}

export const updateUserName = async (name: string) => {
    try {
        await auth.api.updateUser({ body: { name }, headers: await headers() });
        return { success: true }
    } catch (e: any) {
        console.log('Update user failed', e)
        const errorMessage = e?.body?.message || e?.message || 'Failed to update user name'
        return { success: false, error: errorMessage }
    }
}
