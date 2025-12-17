import { NextRequest, NextResponse } from "next/server";
import schema from "../schema";
import prisma from "@/prisma/client";

interface Props {
  params: { id: string };
}

export async function GET(request: NextRequest, { params }: Props) {
    
   const userId = params.id;

    const user =await prisma.user.findUnique({
        where:{id:userId}
    })
    if (!user)
        return NextResponse.json({ error: 'User not found' }, { status: 404 })
   return NextResponse.json(user)
}

export async function PUT(request: NextRequest, { params}: Props) {
    const body = await request.json();
     const userId = params.id;

    const validation = schema.safeParse(body)
     if (!validation.success)
        return NextResponse.json({ error: validation.error }, {status: 404} )
    
    const user = await prisma.user.findUnique({
        where:{id:userId}
    })
    if (!user)
        return NextResponse.json({ error: 'User not found' }, { status: 404 })
   
    const newUser=await prisma.user.update({
        where: { id: userId },
        data: {
            name: body.name,
            email:body.email
        }
    })
    return NextResponse.json(newUser, { status: 200 })
}
export async function DELETE(request: NextRequest, { params}: Props) {
    const body = await request.json();
     const userId = params.id;

     const validation=schema.safeParse(body)  
    if (!validation.success)
        return NextResponse.json({ error: validation.error }, {status: 404} )
   const user=await prisma.user.findUnique({
        where:{id:userId}
    })
    if (!user)
        return NextResponse.json({ error: 'User not found' }, { status: 404 })
    prisma.user.delete({
        where:{id:userId}
    })
    return NextResponse.json({}, { status: 200 })
} 