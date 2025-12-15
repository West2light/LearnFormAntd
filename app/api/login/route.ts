import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
 const body = await request.json();
 const { username, password } = body;
    if (username === "admin" && password === "123456") {
            const fakeToken = "fake-jwt-token";
            const cookieStore = await cookies();
            cookieStore.set('token', fakeToken, {
            httpOnly: true,
            path: '/',
            maxAge: 60 * 60, // 1 giờ
    })
        return NextResponse.json({ message: "Đăng nhập thành công" }, { status: 200 });
    } else {
        return NextResponse.json({ message: "Tên đăng nhập hoặc mật khẩu không đúng" }, { status: 401 });
    }
}