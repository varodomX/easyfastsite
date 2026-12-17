import { NextResponse } from "next/server";

export async function POST(req) {
  try {
    const { email, subject, message } = await req.json();
    if (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254 ||
      typeof subject !== "string" ||
      !subject.trim() ||
      subject.length > 200 ||
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 5000
    ) {
      return NextResponse.json(
        { error: "กรุณากรอกอีเมล หัวข้อ และข้อความให้ครบถ้วน" },
        { status: 400 },
      );
    }
    const fromEmail = process.env.FROM_EMAIL;
    if (!process.env.RESEND_API_KEY || !fromEmail) {
      return NextResponse.json(
        { error: "ระบบส่งข้อความยังไม่พร้อมใช้งาน กรุณาลองใหม่ภายหลัง" },
        { status: 503 },
      );
    }
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [fromEmail],
        reply_to: email,
        subject: subject.trim(),
        text: `From: ${email}\n\n${message.trim()}`,
      }),
    });
    if (!response.ok) {
      return NextResponse.json(
        { error: "ส่งข้อความไม่สำเร็จ กรุณาลองอีกครั้ง" },
        { status: 502 },
      );
    }
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { error: "ส่งข้อความไม่สำเร็จ กรุณาลองอีกครั้ง" },
      { status: 500 },
    );
  }
}
