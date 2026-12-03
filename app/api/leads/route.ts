const validGroups = new Set(["1", "4", "5", "unknown"]);
const validMotivations = new Set(["reconnection", "celebration", "experiences", "privacy", "group"]);

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : "";
}

export async function POST(request: Request) {
  try {
    const data = (await request.json()) as Record<string, unknown>;
    if (clean(data.website, 200)) return Response.json({ reference: "received" }, { status: 201 });

    const coupleName = clean(data.coupleName, 120);
    const whatsapp = clean(data.whatsapp, 40);
    const email = clean(data.email, 160);
    const groupSize = clean(data.groupSize, 20);
    const motivation = clean(data.motivation, 40);
    const consent = data.consent === "yes";

    if (coupleName.length < 3 || whatsapp.length < 7 || !consent) {
      return Response.json({ error: "Preencha o nome do casal, um WhatsApp válido e confirme o consentimento." }, { status: 400 });
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return Response.json({ error: "Introduza um endereço de e-mail válido." }, { status: 400 });
    }

    const reference = `VE27-${Date.now().toString(36).toUpperCase()}-${crypto.randomUUID().slice(0, 4).toUpperCase()}`;

    // Fast local UI development does not boot the Cloudflare runtime. The real
    // production build continues below and persists every submission to D1.
    if (import.meta.env.DEV) {
      return Response.json({ reference }, { status: 201 });
    }

    const [{ getDb }, { leads }] = await Promise.all([
      import("../../../db"),
      import("../../../db/schema"),
    ]);
    const db = getDb();
    await db.insert(leads).values({
      reference,
      coupleName,
      whatsapp,
      email: email || null,
      groupSize: validGroups.has(groupSize) ? groupSize : "1",
      motivation: validMotivations.has(motivation) ? motivation : "reconnection",
      consent: true,
    });

    return Response.json({ reference }, { status: 201 });
  } catch (error) {
    console.error("lead_submission_failed", error);
    return Response.json({ error: "O pedido não foi registado. Tente novamente dentro de alguns instantes." }, { status: 500 });
  }
}
