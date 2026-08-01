export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const file = form.get('file');
    if (!(file instanceof File)) return Response.json({ error: 'Envie um arquivo de currículo.' }, { status: 400 });
    if (file.type !== 'application/pdf') return Response.json({ error: 'Por enquanto, envie um currículo em PDF.' }, { status: 415 });
    if (file.size > 5_000_000) return Response.json({ error: 'O currículo deve ter no máximo 5 MB.' }, { status: 413 });
    const { default: pdf } = await import('pdf-parse/lib/pdf-parse.js');
    const parsed = await pdf(Buffer.from(await file.arrayBuffer()));
    return Response.json({ text: parsed.text.trim(), fileName: file.name });
  } catch { return Response.json({ error: 'Não foi possível ler esse PDF.' }, { status: 422 }); }
}
