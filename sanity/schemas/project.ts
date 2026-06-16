import { defineField, defineType } from "sanity";

export const project = defineType({
  name: "project",
  title: "Projeto",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "string" }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "summary", title: "Resumo", type: "text" }),
    defineField({ name: "coverImage", title: "Imagem de capa", type: "image" }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: {
        list: [
          { title: "Ativo", value: "active" },
          { title: "Encerrado", value: "closed" },
          { title: "Em planejamento", value: "planned" },
        ],
      },
    }),
    defineField({ name: "body", title: "Conteúdo", type: "array", of: [{ type: "block" }] }),
  ],
});
