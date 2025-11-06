import connectDB from "@/lib/db";
import {Todo} from "@/models/Todo";
import {getSession, SessionType} from "@/lib/session";
import {NextResponse} from "next/server";

export async function GET() {
    /*
    * STATUS CODE -
        * 200: Success
        * 401: Unauthorized
        * 500: Internal Server Error
    * */
    try {
        await connectDB();

        const session: SessionType | null = await getSession();
        if (!session) return NextResponse.json({error: "Unauthorized"}, {status: 401});

        const todos = await Todo.find({userID: session.userId});
        return NextResponse.json({todos}, {status: 200});

    } catch (error) {
        console.log(error);
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}

export async function POST(request: Request) {
    /*
    * STATUS CODE -
        * 201: Created
        * 400: Bad Request
        * 401: Unauthorized
        * 500: Internal Server Error
    * */
    try {
        await connectDB();

        const session: SessionType | null = await getSession();
        if (!session) return NextResponse.json({error: "Unauthorized"}, {status: 401});

        const {title} = await request.json();
        if(!title) return NextResponse.json({error: "Invalid request"}, {status: 400});

        const todo = await Todo.create({title, userID: session.userId});
        return NextResponse.json(todo, {status: 201});

    } catch (error) {
        console.log(error);
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}
