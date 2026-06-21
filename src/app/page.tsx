import Link from "next/link";
import { PrismaClient } from "@/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";

const adapter = new PrismaPg({
connectionString: process.env.DATABASE_URL!,
});

const prisma = new PrismaClient({
adapter,
});

const categories = [
"Électronique",
"Maison",
"Mode",
"Mobilier",
"Sport",
"Enfants",
];

export default async function Home() {
const listings = await prisma.listing.findMany({
orderBy: {
createdAt: "desc",
},
include: {
user: true,
},
});

return (
<main className="min-h-screen bg-stone-50 text-slate-900">
<header className="border-b bg-white">
<nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
<div>
<h1 className="text-2xl font-black text-emerald-700">
LaSecondeVie
</h1>
<p className="text-xs text-slate-500">
Marketplace suisse durable
</p>
</div>

<Link
href="/annonces/nouvelle"
className ="rounded-full bg-emerald-600 px-5 py-2 text-whitw shadow"
>
    Déposer une annonce
</Link>
</nav>
</header>

<section className="bg-emerald-700 px-6 py-20 text-white">
<div className="mx-auto max-w-7xl">
<p className="mb-4 font-semibold text-emerald-100">
Acheter moins cher. Vendre plus simple. Réutiliser mieux.
</p>

<h2 className="max-w-3xl text-4xl font-black leading-tight md:text-6xl">
Donnez une seconde vie aux objets autour de vous.
</h2>

<p className="mt-6 max-w-2xl text-lg text-emerald-50">
Trouvez des objets d’occasion près de chez vous en Suisse.
</p>
</div>
</section>

<section className="mx-auto max-w-7xl px-6 py-12">
<h3 className="mb-6 text-2xl font-black">Catégories populaires</h3>

<div className="grid grid-cols-2 gap-4 md:grid-cols-6">
{categories.map((category) => (
<button
key={category}
className="rounded-2xl bg-white p-5 text-left font-bold shadow-sm"
>
<div className="mb-4 h-10 w-10 rounded-full bg-emerald-100" />
{category}
</button>
))}
</div>
</section>

<section className="mx-auto max-w-7xl px-6 pb-16">
<h3 className="mb-6 text-2xl font-black">Annonces récentes</h3>

<div className="grid gap-5 md:grid-cols-4">
{listings.map((item) => (
<Link
href={`/annonces/${item.id}`}
key={item.id}
className="overflow-hiden rounded-3xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
>  
{item.imageUrl ? (
<img
src={item.imageUrl}
alt={item.title}
className="h-44 w-full object-cover"
/>
) : (
<div className="h-44 bg-gradient-to-br from-emerald-100 to-stone-200" />
)}
<div className="p-5">
<h4 className="font-bold">{item.title}</h4>

<p className="mt-2 text-xl font-black text-emerald-700">
CHF {item.price}
</p>

<p className="mt-1 text-sm text-slate-500">
Vendu par {item.user.name}
</p>
</div>
</Link>
))}
</div>
</section>
</main>
);
}