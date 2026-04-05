"use server";

import { z } from "zod";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { signIn } from "@/lib/auth";
import { sendEmail } from "@/lib/email";
import { slugify } from "@/lib/utils";

const registerSchema = z.object({
  name: z.string().min(2, "Name muss mindestens 2 Zeichen haben"),
  email: z.string().email("Ungültige E-Mail-Adresse"),
  password: z
    .string()
    .min(8, "Passwort muss mindestens 8 Zeichen haben")
    .regex(/[A-Z]/, "Passwort muss mindestens einen Großbuchstaben enthalten")
    .regex(/[0-9]/, "Passwort muss mindestens eine Zahl enthalten"),
  orgName: z.string().min(2, "Organisationsname muss mindestens 2 Zeichen haben"),
});

const forgotPasswordSchema = z.object({
  email: z.string().email("Ungültige E-Mail-Adresse"),
});

export type AuthActionState = {
  success: boolean;
  error?: string;
};

export async function registerAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const rawData = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    orgName: formData.get("orgName") as string,
  };

  const parsed = registerSchema.safeParse(rawData);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const { name, email, password, orgName } = parsed.data;

  // Check if user already exists
  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return { success: false, error: "Ein Benutzer mit dieser E-Mail existiert bereits" };
  }

  // Create organization
  const baseSlug = slugify(orgName);
  const slug = `${baseSlug}-${Date.now().toString(36)}`;

  const org = await prisma.organization.create({
    data: {
      name: orgName,
      slug,
      plan: "STARTER",
      trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14-day trial
    },
  });

  // Create user
  const passwordHash = await bcrypt.hash(password, 12);

  await prisma.user.create({
    data: {
      email,
      name,
      passwordHash,
      role: "OWNER",
      orgId: org.id,
      emailVerified: new Date(),
    },
  });

  // Sign in immediately
  await signIn("credentials", {
    email,
    password,
    redirect: false,
  });

  return { success: true };
}

export async function forgotPasswordAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const parsed = forgotPasswordSchema.safeParse({
    email: formData.get("email") as string,
  });

  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0].message };
  }

  const { email } = parsed.data;

  const user = await prisma.user.findUnique({
    where: { email },
  });

  // Always return success to prevent email enumeration
  if (!user) {
    return { success: true };
  }

  // Generate a simple reset token using a hash of user id + timestamp
  const resetToken = Buffer.from(`${user.id}:${Date.now()}`).toString("base64url");

  // Send reset email
  const resetUrl = `${process.env.NEXT_PUBLIC_APP_URL}/reset-password?token=${resetToken}`;

  try {
    await sendEmail({
      to: email,
      subject: "VELYRA — Passwort zurücksetzen",
      html: `
        <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 40px 20px;">
          <h1 style="color: #c8a97e; font-size: 24px;">Passwort zurücksetzen</h1>
          <p>Hallo ${user.name ?? ""},</p>
          <p>Klicke auf den folgenden Link, um dein Passwort zurückzusetzen:</p>
          <a href="${resetUrl}" style="display: inline-block; padding: 12px 24px; background: #c8a97e; color: #000; text-decoration: none; border-radius: 8px; font-weight: 600;">Passwort zurücksetzen</a>
          <p style="color: #888; font-size: 14px; margin-top: 20px;">Dieser Link ist 1 Stunde gültig.</p>
          <p style="color: #888; font-size: 14px;">Wenn du diese E-Mail nicht angefordert hast, kannst du sie ignorieren.</p>
        </div>
      `,
    });
  } catch {
    // Don't expose email sending errors
  }

  return { success: true };
}

export async function loginAction(
  _prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> {
  const email = formData.get("email") as string;
  const password = formData.get("password") as string;

  if (!email || !password) {
    return { success: false, error: "E-Mail und Passwort sind erforderlich" };
  }

  try {
    await signIn("credentials", {
      email,
      password,
      redirect: false,
    });
    return { success: true };
  } catch {
    return { success: false, error: "Ungültige Anmeldedaten" };
  }
}
