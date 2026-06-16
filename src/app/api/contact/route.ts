import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as {
      nome?: string;
      email?: string;
      telefone?: string;
      municipio?: string;
      assunto?: string;
      mensagem?: string;
      consentimento?: boolean;
    };

    const nome = body.nome?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const telefone = body.telefone?.trim() ?? "";
    const municipio = body.municipio?.trim() ?? "";
    const assunto = body.assunto?.trim() ?? "";
    const mensagem = body.mensagem?.trim() ?? "";
    const consentimento = Boolean(body.consentimento);

    if (!nome || !email || !telefone || !municipio || !assunto || !mensagem) {
      return NextResponse.json(
        { message: "Preencha todos os campos obrigatórios." },
        { status: 400 }
      );
    }

    if (!consentimento) {
      return NextResponse.json(
        { message: "Consentimento é obrigatório." },
        { status: 400 }
      );
    }

    if (mensagem.length < 10) {
      return NextResponse.json(
        { message: "Mensagem muito curta. Tente novamente." },
        { status: 400 }
      );
    }

    const created = await prisma.contactMessage.create({
      data: {
        nome,
        email,
        telefone,
        municipio,
        assunto,
        mensagem,
        consentimento,
        status: "new",
      },
    });

    return NextResponse.json({ ok: true, id: created.id }, { status: 201 });
  } catch (err) {
    return NextResponse.json(
      { message: "Não foi possível salvar a mensagem." },
      { status: 500 }
    );
  }
}

