import connectDB from "@/lib/db";
import {getSession, SessionType} from "@/lib/session";
import {Todo} from "@/models/Todo";
import {NextRequest, NextResponse} from "next/server";

export async function PUT(request: NextRequest, context: {params: Promise<{id: string}>}) {
    /*
    * STATUS CODE -
        * 200: Success
        * 400: Bad Request
        * 401: Unauthorized
        * 404: Not Found
        * 500: Internal Server Error
    * */
    try {
        await connectDB();
        const params = await context.params;

        const session: SessionType | null = await getSession();
        if(!session) return NextResponse.json({error: "Unauthorized"}, {status: 401});

        const body = await request.json();
        const { title, completed } = body;
        if(!title) return NextResponse.json({error: "Invalid request"}, {status: 400});

        const todo = await Todo.findByIdAndUpdate(params.id, {title, completed});
        if(!todo) return NextResponse.json({error: "Todo not found"}, {status: 404});

        return NextResponse.json({todo}, {status: 200});

    } catch (err) {
        console.log(err);
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}

export async function DELETE(_: NextRequest, context: {params: Promise<{id: string}>}) {
    /*
    * STATUS CODE -
        * 200: Success
        * 400: Bad Request
        * 401: Unauthorized
        * 404: Not Found
        * 500: Internal Server Error
    * */
    try {
        await connectDB();
        const params = await context.params;

        const session: SessionType | null = await getSession();
        if(!session) return NextResponse.json({error: "Unauthorized"}, {status: 401});

        const deletedTodo = await Todo.findByIdAndDelete(params.id);
        if(!deletedTodo) return NextResponse.json({error: "Todo not found"}, {status: 404});

        return NextResponse.json({message: "Deleted successfully"}, {status: 200});

    } catch (error) {
        console.log(error);
        return NextResponse.json({error: "Internal Server Error"}, {status: 500});
    }
}

export function GET() {
    return NextResponse.json({message: "GET method not allowed"}, {status: 405});
}