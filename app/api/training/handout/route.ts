import { readFile } from "fs/promises"
import path from "path"
import { cookies } from "next/headers"
import { NextResponse } from "next/server"
import { readCookieName, verifyAccessToken } from "@/lib/training"

export const runtime = "nodejs"

export async function GET() {
  const jar = await cookies()
  const email = verifyAccessToken(jar.get(readCookieName())?.value)
  if (!email) {
    return NextResponse.json({ error: "Sign in to download the handout." }, { status: 401 })
  }

  const file = await readFile(
    path.join(process.cwd(), "content/training/working-with-baby-loss-handout.pdf")
  )

  return new NextResponse(file, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="Working-with-Baby-Loss-handout.pdf"',
      "Cache-Control": "private, no-store",
    },
  })
}
