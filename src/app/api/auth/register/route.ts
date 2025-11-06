import connectDB from "@/lib/db";
import {NextResponse} from "next/server";
import {User} from "@/models/User";
import bcrypt from "bcryptjs";

export async function POST(request: Request) {
    /*
    * STATUS CODE -
        * 201: Created
        * 400: Bad Request
        * 500: Internal Server Error
    * */

    try {
        await connectDB();
        const {email, password} = await request.json();

        if(!email || !password) {
            return NextResponse.json({message: "Email and password are required"}, {status: 400});
        }

        const user = await User.findOne({ email });
        if(user) {
            return NextResponse.json({message: "User already exists"}, {status: 400});
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        await User.create({ email, password: hashedPassword});

        return NextResponse.json({message: "User registered successfully"}, {status: 201});
    } catch (error) {
        console.log(error);
        return NextResponse.json({message: "Internal Server Error"}, {status: 500});
    }
}