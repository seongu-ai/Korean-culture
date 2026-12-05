export function GET() {
  return Response.json(
    {
      ok: true,
      app: 'The Hidden Story of Gosa',
    },
    { status: 200 },
  );
}
