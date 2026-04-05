"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";
import { Loader2, Mail, Lock, User, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { registerAction, type AuthActionState } from "@/lib/actions/auth";

export default function RegisterPage() {
  const router = useRouter();

  const [state, formAction, isPending] = useActionState<AuthActionState, FormData>(
    registerAction,
    { success: false }
  );

  useEffect(() => {
    if (state.success) {
      router.push("/dashboard");
      router.refresh();
    }
  }, [state.success, router]);

  return (
    <div className="rounded-2xl border border-border bg-card p-8 shadow-xl">
      <div className="mb-6 text-center">
        <h1 className="font-display text-2xl font-bold">Konto erstellen</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Starte mit 14 Tagen kostenloser Testphase
        </p>
      </div>

      {state.error && (
        <div className="mb-4 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {state.error}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="name">Vollständiger Name</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="name"
              name="name"
              type="text"
              placeholder="Max Mustermann"
              className="pl-10"
              required
              autoComplete="name"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="orgName">Unternehmen</Label>
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="orgName"
              name="orgName"
              type="text"
              placeholder="Muster GmbH"
              className="pl-10"
              required
            />
          </div>
        </div>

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

        <div className="space-y-2">
          <Label htmlFor="password">Passwort</Label>
          <div className="relative">
            <Lock className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              id="password"
              name="password"
              type="password"
              placeholder="Min. 8 Zeichen, 1 Großbuchstabe, 1 Zahl"
              className="pl-10"
              required
              autoComplete="new-password"
            />
          </div>
          <p className="text-xs text-muted-foreground">
            Mindestens 8 Zeichen, ein Großbuchstabe und eine Zahl
          </p>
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
              Konto wird erstellt...
            </>
          ) : (
            "Kostenlos starten"
          )}
        </Button>

        <p className="text-center text-xs text-muted-foreground">
          Mit der Registrierung stimmst du unseren{" "}
          <Link href="/terms" className="text-[#c8a97e] hover:underline">
            AGB
          </Link>{" "}
          und der{" "}
          <Link href="/privacy" className="text-[#c8a97e] hover:underline">
            Datenschutzerklärung
          </Link>{" "}
          zu.
        </p>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Bereits ein Konto?{" "}
        <Link href="/login" className="text-[#c8a97e] hover:underline">
          Anmelden
        </Link>
      </p>
    </div>
  );
}
