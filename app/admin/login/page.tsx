"use client";
import { useActionState } from "react";
import { login } from "../actions";
import { TaporaLogo } from "@/components/tapora/TaporaLogo";
export default function Login() {
  const [state, action, busy] = useActionState(login, {});
  return (
    <form action={action} className="mx-auto max-w-sm space-y-4 px-5 py-24">
      <div className="mb-6"><TaporaLogo size="md" tone="gold" /></div>
      <h1 className="font-display text-2xl font-semibold">Sign in to TAPORA</h1>
      <label className="block text-sm text-[#9A9FA8]">Email<input name="email" type="email" required className="field mt-1" /></label>
      <label className="block text-sm text-[#9A9FA8]">Password<input name="password" type="password" required className="field mt-1" /></label>
      {state.error && <p role="alert" className="text-sm text-[#E45B63]">{state.error}</p>}
      <button disabled={busy} className="btn w-full">{busy ? "Signing in" : "Sign in"}</button>
    </form>
  );
}
