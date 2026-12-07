"use server";

import { signIn, signOut } from "@/auth";

export async function loggInn() {
  await signIn("idura", { redirectTo: "/boliger" });
}

export async function loggUt() {
  await signOut({ redirectTo: "/" });
}
