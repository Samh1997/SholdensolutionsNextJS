import { NextResponse } from "next/server";

import { sendEmail } from "../lib/sendgrid";

// Handles GET requests to /api
export async function GET() {
  // ...
  return NextResponse.json({ message: "Hello World" });
}

// Handles POST requests to /api
export async function POST(request: Request) {
  // ...

  const requestBody = await request.json();

  const fullname = requestBody.fullname;
  const email = requestBody.email;
  const subject = requestBody.subject;
  const message = requestBody.message;
  const company = requestBody.company;

  console.log("Full Name:", fullname);
  console.log("Email:", email);
  console.log("Subject:", subject);
  console.log("Message:", message);


  try {
    await sendEmail(fullname, company, email, message, "Contact Form - Sholden Solutions");
    
  } catch (error) {
    console.error(error);
    
  }
  

  return NextResponse.json({ message: "Hello World",
  fullname,
  email,


});
}