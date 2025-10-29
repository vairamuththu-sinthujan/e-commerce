// app/api/auth/user/route.ts
import { getKindeServerSession } from "@kinde-oss/kinde-auth-nextjs/server"
import { NextResponse } from "next/server"

export async function GET() {
    const { isAuthenticated, getUser } = getKindeServerSession()
    const auth = await isAuthenticated()
    const user = auth ? await getUser() : null


    return NextResponse.json({ isAuthenticated: auth, user })
}