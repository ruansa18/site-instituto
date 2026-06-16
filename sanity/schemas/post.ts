import { defineField, defineType } from "sanity";

export const post = defineType({
  name: "post",
  title: "Notícia",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Título", type: "string" }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "title" } }),
    defineField({ name: "publishedAt", title: "Data de publicação", type: "datetime" }),
    defineField({ name: "excerpt", title: "Resumo", type: "text" }),
    defineField({ name: "coverImage", title: "Imagem de capa", type: "image" }),
    defineField({ name: "body", title: "Conteúdo", type: "array", of: [{ type: "block" }] }),
  ],
});
