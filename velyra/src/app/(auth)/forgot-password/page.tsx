"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2, Mail, ArrowLeft, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { forgotPasswordAction, type AuthActionState } from "@/lib/actions/auth";

export default function ForgotPasswordPage() {
  const [state, formAction, isPending] = useActionState<AuthActionState, FormData>(
    forgotPasswordAction,
    { success: false }
  );

  if (state.success) {
    return (
      <div className="rounded-2xl border border-border bg-card p-8 shadow-xl text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-500/10">
          <CheckCircle2 className="h-6 w-6 text-emerald-500" />
        </div>
        <h1 className="font-display text-2xl font-bold">E-Mail gesendet</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Falls ein Konto mit dieser E-Mail existiert, haben wir dir einen Link
          zum Zurücksetzen deines Passworts gesendet.
        </p>
        <Link href="/login">
          <Button variant="outline" className="mt-6">
            <ArrowLeft className="h-4 w-4" />
            Zurück zum Login
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
      <div className="mb-6 text-center">
        <h1 className="font-display text-2xl font-bold">Passwort vergessen?</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Gib deine E-Mail-Adresse ein und wir senden dir einen Link zum
          Zurücksetzen
        </p>
      </div>

      {state.error && (
        <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {state.error}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="email">E-Mail</Label>
          <div className="relative">
            <Mail className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="email"
              name="email"
              type="email"
              placeholder="name@unternehmen.de"
              className="pl-10"
              required
              autoComplete="email"
            />
          </div>
        </div>

        <Button
          type="submit"
          variant="gold"
          className="w-full"
          disabled={isPending}
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Wird gesendet...
            </>
          ) : (
            "Link senden"
          )}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        <Link
          href="/login"
          className="inline-flex items-center gap-1 text-[#c8a97e] hover:underline"
        >
          <ArrowLeft className="h-3 w-3" />
          Zurück zum Login
        </Link>
      </p>
    </div>
  );
}
