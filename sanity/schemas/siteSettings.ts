import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configurações do site",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Nome", type: "string" }),
    defineField({ name: "tagline", title: "Tagline", type: "string" }),
    defineField({ name: "description", title: "Descrição", type: "text" }),
    defineField({ name: "logo", title: "Logo", type: "image" }),
    defineField({
      name: "social",
      title: "Redes sociais",
      type: "object",
      fields: [
        defineField({ name: "instagram", type: "url" }),
        defineField({ name: "facebook", type: "url" }),
        defineField({ name: "linkedin", type: "url" }),
        defineField({ name: "youtube", type: "url" }),
      ],
    }),
  ],
});
