import type { Session } from "next-auth";
import { redirect } from "next/navigation";
import { auth } from "@/auth";

/** Returnerer sesjonen, eller sender til forsiden. Brukes i alle beskyttede sider, actions og routes. */
export async function requireSession(): Promise<Session> {
  const session = await auth();
  if (!session?.sub) redirect("/");
  return session;
}
