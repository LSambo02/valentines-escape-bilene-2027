export async function POST() {
  return Response.json(
    {
      error: "This form endpoint has been retired. Enquiries now open directly in WhatsApp for review before sending.",
    },
    { status: 410 },
  );
}
