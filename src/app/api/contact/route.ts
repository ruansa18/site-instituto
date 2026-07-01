import { NextResponse } from "next/server";
import { Resend } from "resend";

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function row(label: string, value: string) {
  return `
    <tr>
      <td style="padding:6px 12px;font-weight:bold;color:#082f63;vertical-align:top;white-space:nowrap;">${label}</td>
      <td style="padding:6px 12px;color:#334155;">${escapeHtml(value).replace(/\n/g, "<br>")}</td>
    </tr>`;
}

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      nome?: string;
      email?: string;
      telefone?: string;
      municipio?: string;
      assunto?: string;
      mensagem?: string;
    };

    const nome = body.nome?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const telefone = body.telefone?.trim() ?? "";
    const municipio = body.municipio?.trim() ?? "";
    const assunto = body.assunto?.trim() ?? "";
    const mensagem = body.mensagem?.trim() ?? "";

    if (!nome || !email || !assunto || !mensagem) {
      return NextResponse.json(
        { message: "Preencha todos os campos obrigatórios." },
        { status: 400 }
      );
    }

    if (mensagem.length < 10) {
      return NextResponse.json(
        { message: "Mensagem muito curta. Tente novamente." },
        { status: 400 }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.CONTACT_EMAIL_TO;
    const from = process.env.CONTACT_EMAIL_FROM ?? "onboarding@resend.dev";

    if (!apiKey || !to) {
      return NextResponse.json(
        { message: "Não foi possível enviar a mensagem. Tente novamente." },
        { status: 500 }
      );
    }

    const rows = [
      row("Nome", nome),
      row("E-mail", email),
      telefone ? row("Telefone", telefone) : "",
      municipio ? row("Município/Instituição", municipio) : "",
      row("Assunto", assunto),
      row("Mensagem", mensagem),
    ].join("");

    const html = `
      <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;">
        <h2 style="color:#082f63;border-bottom:3px solid #ff6b1a;padding-bottom:8px;">
          Novo contato pelo site
        </h2>
        <table style="width:100%;border-collapse:collapse;font-size:14px;">
          ${rows}
        </table>
      </div>`;

    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      replyTo: email,
      subject: `Novo contato pelo site — ${assunto}`,
      html,
    });

    if (error) {
      return NextResponse.json(
        { message: "Não foi possível enviar a mensagem. Tente novamente." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { message: "Não foi possível enviar a mensagem. Tente novamente." },
      { status: 500 }
    );
  }
}
