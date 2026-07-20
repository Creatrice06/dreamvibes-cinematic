import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const fallbackEmail = "bastien.dreamvibes@gmail.com";
const windowMs = 15 * 60 * 1000;
const maxRequestsPerWindow = 5;
const requestLog = new Map<string, number[]>();
const restaurantTypes = [
  "Gastronomique",
  "Bistronomique",
  "Méditerranéen",
  "Indépendant premium",
  "Autre restaurant à identité forte",
] as const;
const objectives = [
  "Faire ressentir notre atmosphère",
  "Valoriser une carte ou une offre saisonnière",
  "Soutenir une ouverture de terrasse",
  "Promouvoir un service ou un événement",
  "Clarifier notre signature visuelle",
  "Autre objectif",
] as const;

const auditSchema = z
  .object({
    fullName: z.string().trim().min(2).max(100),
    restaurantName: z.string().trim().min(2).max(120),
    city: z.string().trim().min(2).max(100),
    email: z.email().max(160),
    phone: z.string().trim().max(30).optional().default(""),
    website: z.string().trim().min(2).max(180),
    restaurantType: z.enum(restaurantTypes),
    objective: z.enum(objectives),
    desiredFeeling: z.string().trim().min(10).max(1000),
    consent: z.literal(true),
    companyWebsite: z.string().max(200).optional().default(""),
  })
  .strict();

function clientIp(request: NextRequest) {
  return request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
}

function isSameOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  if (!origin) return true;

  try {
    return new URL(origin).host === request.nextUrl.host;
  } catch {
    return false;
  }
}

function headerSafe(value: string) {
  return value.replace(/[\r\n\u2028\u2029]+/g, " ").trim();
}

function isRateLimited(ip: string) {
  const now = Date.now();
  const recent = (requestLog.get(ip) || []).filter((timestamp) => now - timestamp < windowMs);
  recent.push(now);
  requestLog.set(ip, recent);

  if (requestLog.size > 1_000) {
    for (const [key, timestamps] of requestLog) {
      if (!timestamps.some((timestamp) => now - timestamp < windowMs)) requestLog.delete(key);
    }
  }

  return recent.length > maxRequestsPerWindow;
}

function response(body: { message: string }, status: number) {
  return NextResponse.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

export async function POST(request: NextRequest) {
  if (request.headers.get("sec-fetch-site") === "cross-site" || !isSameOrigin(request)) {
    return response({ message: "Cette demande doit être envoyée depuis le formulaire DreamVibes Studio." }, 403);
  }

  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return response({ message: "Le format de la demande n’est pas accepté." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length") || 0);
  if (contentLength > 16_384) {
    return response({ message: "La demande est trop volumineuse." }, 413);
  }

  if (isRateLimited(clientIp(request))) {
    return response({ message: "Trop de tentatives. Réessayez dans quelques minutes." }, 429);
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return response({ message: "Le formulaire est incomplet ou mal formaté." }, 400);
  }

  const parsed = auditSchema.safeParse(payload);
  if (!parsed.success) {
    const consentIssue = parsed.error.issues.some((issue) => issue.path[0] === "consent");
    return response(
      {
        message: consentIssue
          ? "Votre consentement est nécessaire pour traiter la demande."
          : "Vérifiez les champs du formulaire avant de réessayer.",
      },
      400,
    );
  }

  if (parsed.data.companyWebsite) {
    return response({ message: "Votre demande d’audit a bien été envoyée." }, 200);
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.AUDIT_TO_EMAIL || fallbackEmail;
  const fromEmail = process.env.AUDIT_FROM_EMAIL || "DreamVibes Studio <onboarding@resend.dev>";
  if (!apiKey) {
    return response(
      {
        message: `L’envoi du formulaire doit encore être configuré. Écrivez directement à ${fallbackEmail}.`,
      },
      503,
    );
  }

  const data = parsed.data;
  const emailText = [
    "Nouvelle demande d’audit ÉTAT — Restaurants",
    "",
    `Prénom et nom : ${data.fullName}`,
    `Restaurant : ${data.restaurantName}`,
    `Ville : ${data.city}`,
    `E-mail : ${data.email}`,
    `Téléphone : ${data.phone || "Non renseigné"}`,
    `Site ou Instagram : ${data.website}`,
    `Type de restaurant : ${data.restaurantType}`,
    `Objectif principal : ${data.objective}`,
    "",
    "Émotion recherchée :",
    data.desiredFeeling,
    "",
    "Consentement : accepté pour répondre à la demande.",
  ].join("\n");

  try {
    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: data.email,
        subject: `Audit ÉTAT — ${headerSafe(data.restaurantName)} · ${headerSafe(data.city)}`,
        text: emailText,
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!resendResponse.ok) {
      return response(
        { message: `L’envoi n’a pas abouti. Écrivez directement à ${fallbackEmail}.` },
        502,
      );
    }
  } catch {
    return response(
      { message: `Le service d’envoi est momentanément indisponible. Écrivez à ${fallbackEmail}.` },
      502,
    );
  }

  return response(
    { message: "Votre demande d’audit a bien été envoyée. Nous revenons vers vous par e-mail." },
    200,
  );
}
