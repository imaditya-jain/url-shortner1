import { NextRequest, NextResponse } from "next/server";
import pool from "@/app/lib/db";
import bcrypt from "bcryptjs";

export async function POST(req: NextRequest){
    try {
        const {name, email, password} = await req.json();

        if(!name || !email || !password) return NextResponse.json({success: false, error:"Please provide all required fields."},{status: 400})

        const hashedPassword = await bcrypt.hash(password, 10)

        const query2 = `INSERT INTO users (name, email, password) VALUES ($1, $2, $3)  RETURNING id, name, email, createdat`
        const values2 = [name, email, hashedPassword]

        const result = await pool.query(query2, values2);
        const user = await result.rows[0];

        return NextResponse.json({success: true, message:"User created successfully.", data:{user}},{status:201})

    } catch (error : unknown) {
        if (typeof error === "object" && error !== null && "code" in error && error.code === "23505") return NextResponse.json({ success: false, error: "User already exists." },{ status: 409 });

        if(error instanceof Error){
            console.log(`An Error occurred while registering new user: ${error.message}`);
        }else{
            console.log(`An unknown error occurred while regsitering new user: {error}`)
        }

        return NextResponse.json({success: false, error:'Internal Server Error.'},{status: 500})
    }
}