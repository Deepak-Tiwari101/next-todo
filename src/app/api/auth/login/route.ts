import connectDB from "@/lib/db";
import {NextResponse} from "next/server";
import {User} from "@/models/User";
import bcrypt from "bcryptjs";
import {createSession, getSession} from "@/lib/session";

export async function POST(request: Request) {
    /*
    * STATUS CODE -
        * 200: Success
        * 400: Bad Request
        * 401: Unauthorized
        * 500: Internal Server Error
    * */
    try{
        await connectDB();
        const {email, password} = await request.json();

        if(!email || !password) {
            return NextResponse.json({message: "Email and password are required"}, {status: 400});
        }

        const user = await User.findOne({email});
        if(!user) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });

        await createSession(user._id.toString());

        return NextResponse.json({message: "Login successful"}, {status: 200});
    } catch (error) {
        console.log(error);
        return NextResponse.json({message: "Internal Server Error"}, {status: 500});
    }
}