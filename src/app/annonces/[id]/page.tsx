import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
adapter,
});

export default async function DetailAnnonce({
params,
}: {
params: Promise<{ id: string }>;
}) {
const { id } = await params;

const annonce = await prisma.listing.findUnique({
where: {
id: Number(id),
},
});

if (!annonce) {
return <div>Annonce introuvable</div>;
}

return (
<main className="min-h-screen bg-stone-50 p-8">
<div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 shadow-lg">
{annonce.imageUrl && (
<img
src={annonce.imageUrl}
alt={annonce.title}
className="mb-6 h-96 w-full rounded-2xl object-cover"
/>
)}   
<h1 className="text-4xl font-bold mb-4 text-black">
{annonce.title}
</h1>

<p className="text-xl text-emerald-700 font-semibold mb-6">
CHF {annonce.price}
</p>

<p className="text-black">
{annonce.description}
</p>
</div>
</main>
);
}