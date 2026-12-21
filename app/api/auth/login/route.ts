import pool from "@/app/lib/db";
import bcrypt from "bcryptjs";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req:NextRequest) {
    try {
        const {email, password} = await req.json();

        if(!email || !password) return NextResponse.json({success: false, error:'Please provide all fields.'},{status: 400});

        const query = `SELECT * FROM users WHERE email=$1`;
        const values = [email];

        const userResult = await pool.query(query,values);

        if(userResult.rows.length == 0) return NextResponse.json({success: false, error:"User does not exist"},{status: 404});

        const user = await userResult.rows[0]

        const isPasswordMatched = await bcrypt.compare(password, user?.password);

        if(!isPasswordMatched) return NextResponse.json({success: false, error:'Invalid credentials'},{status: 401});

        return NextResponse.json({success: true, message:'Login successfully'},{status: 200})

    } catch (error) {
        if(error instanceof Error){
            console.log(`An error occurred while login an user: ${error.message}`)
        }else{
            console.log(`An unknown error occurred while login an user: ${error}`)
        }

        return NextResponse.json({success: false, error:'Internal Server Error'},{status: 500})
    }
}