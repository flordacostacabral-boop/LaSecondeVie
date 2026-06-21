import { writeFile } from "fs/promises";
import path from "path";
import { redirect } from "next/navigation";
import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
adapter,
});

export default function NouvelleAnnonce() {
async function createListing(formData: FormData) {
"use server";

const title = formData.get("title") as string;
const description = formData.get("price") as string;
const price = Number(formData.get("price"));
const image = formData.get("image") as File;

let imageUrl = "";

if (image && image.size > 0) {
const bytes = await image.arrayBuffer();
const buffer = Buffer.from(bytes);

const fileName = `${Date.now()}-${image.name}`;
const filePath = path.join(process.cwd(), "public/uploads", fileName);

await writeFile(filePath, buffer);

imageUrl = `/uploads/${fileName}`;
}
await prisma.listing.create({
data: {
title,
description,
price,
imageUrl,
userId: 1,
},
});

redirect("/");
}

return (
<main className="min-h-screen bg-stone-50 p-8">
<div className="mx-auto max-w-2xl rounded-3xl bg-white p-8 shadow-lg">
<h1 className="mb-6 text-3xl font-bold text-black">
Déposer une annonce
</h1>

<form action={createListing} className="space-y-4 text-black">
<input
name="title"
type="text"
placeholder="Titre de l'annonce"
className="w-full rounded-xl border p-3 text-black"
required
/>

<textarea
name="description"
placeholder="Description"
className="w-full rounded-xl border p-3 text-black"
rows={5}
required
/>

<input
name="price"
type="number"
placeholder="Prix (CHF)"
className="w-full rounded-xl border p-3 text-black"
required
/>
<input
name="image"
type="file"
accept="image/*"
className="w-full rounded-xl border p-3 text-black"
/>
<input
type="text"
placeholder="Ville"
className="w-full rounded-xl border p-3 text-black"
/>

<button
type="submit"
className="w-full rounded-xl bg-emerald-600 p-3 font-semibold text-white"
>
Publier l'annonce
</button>
</form>
</div>
</main>
);
}
