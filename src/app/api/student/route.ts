import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

export async function GET() {
  const students = await prisma.mstStudent.findMany();
  return NextResponse.json(students);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { StudentName } = body;

    const newStudent = await prisma.mstStudent.create({
      data: { StudentName },
    });

    return NextResponse.json(newStudent, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to create student" },
      { status: 500 }
    );
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = Number(searchParams.get("id"));

    await prisma.mstStudent.delete({
      where: { Id: id },
    });

    return NextResponse.json({ message: "Student deleted successfully" });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to delete student" },
      { status: 500 }
    );
  }
}

// ✅ Update student
export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { Id, StudentName } = body;

    const updatedStudent = await prisma.mstStudent.update({
      where: { Id },
      data: { StudentName },
    });

    return NextResponse.json(updatedStudent);
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Failed to update student" },
      { status: 500 }
    );
  }
}
