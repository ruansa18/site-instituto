import { defineField, defineType } from "sanity";

export const teamMember = defineType({
  name: "teamMember",
  title: "Membro da equipe",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nome", type: "string" }),
    defineField({ name: "role", title: "Cargo", type: "string" }),
    defineField({ name: "photo", title: "Foto", type: "image" }),
    defineField({ name: "bio", title: "Bio", type: "text" }),
  ],
});
