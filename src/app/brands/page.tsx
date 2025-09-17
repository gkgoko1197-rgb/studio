
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';
import { StarRating } from '@/components/star-rating';

const brands = [
  { name: 'adidas originals', logo: 'https://img.logoipsum.com/284.svg', url: 'https://www.adidas.com', rating: 4 },
  { name: 'Asics', logo: 'https://img.logoipsum.com/285.svg', url: 'https://www.asics.com', rating: 3 },
  { name: 'Aries', logo: 'https://img.logoipsum.com/286.svg', url: 'https://www.ariesarise.com', rating: 4.5 },
  { name: 'Almost Gods', logo: 'https://img.logoipsum.com/287.svg', url: 'https://almostgods.com', rating: 3.1 },
  { name: 'Billionaire Boys Club', logo: 'https://img.logoipsum.com/288.svg', url: 'https://www.bbcicecream.com', rating: 4.2 },
  { name: 'Birkenstock', logo: 'https://img.logoipsum.com/289.svg', url: 'https://www.birkenstock.com', rating: 4.8 },
  { name: 'Carhartt', logo: 'https://img.logoipsum.com/290.svg', url: 'https://www.carhartt-wip.com', rating: 4.6 },
  { name: 'Clarks Originals', logo: 'https://img.logoipsum.com/291.svg', url: 'https://www.clarksoriginals.com', rating: 3.9 },
  { name: 'Converse', logo: 'https://img.logoipsum.com/292.svg', url: 'https://www.converse.com', rating: 4.7 },
  { name: 'Crocs', logo: 'https://img.logoipsum.com/293.svg', url: 'https://www.crocs.com', rating: 3.5 },
  { name: 'EDWIN', logo: 'https://img.logoipsum.com/294.svg', url: 'https://edwin-europe.com', rating: 4.1 },
  { name: 'FARAK', logo: 'https://img.logoipsum.com/295.svg', url: 'https://www.farak.in', rating: 3.8 },
  { name: 'FDMTL', logo: 'https://img.logoipsum.com/296.svg', url: 'http://www.fdmtl.com', rating: 4.0 },
  { name: 'Fila', logo: 'https://img.logoipsum.com/297.svg', url: 'https://www.fila.com', rating: 4.3 },
  { name: 'Gaston Luga', logo: 'https://img.logoipsum.com/298.svg', url: 'https://gastonluga.com', rating: 4.4 },
  { name: 'HUF', logo: 'https://img.logoipsum.com/299.svg', url: 'https://hufworldwide.com', rating: 4.1 },
  { name: 'Hypebeast', logo: 'https://img.logoipsum.com/300.svg', url: 'https://hypebeast.com', rating: 4.9 },
  { name: 'Icecream', logo: 'https://img.logoipsum.com/301.svg', url: 'https://www.bbcicecream.com', rating: 3.7 },
  { name: 'Jaywalking', logo: 'https://img.logoipsum.com/302.svg', url: 'https://www.jaywalking.co.in', rating: 3.2 },
  { name: 'Jordan', logo: 'https://img.logoipsum.com/303.svg', url: 'https://www.nike.com/jordan', rating: 5.0 },
  { name: 'LaMJC', logo: 'https://img.logoipsum.com/304.svg', url: 'https://lamjc.com', rating: 4.0 },
  { name: 'MM6 Maison Margiela', logo: 'https://img.logoipsum.com/305.svg', url: 'https://www.maisonmargiela.com/en-us/mm6', rating: 4.6 },
  { name: 'Naked & Famous', logo: 'https://img.logoipsum.com/306.svg', url: 'https://www.nakedandfamousdenim.com', rating: 4.2 },
  { name: 'No Problemo', logo: 'https://img.logoipsum.com/307.svg', url: 'https://ariesarise.com/collections/no-problemo', rating: 4.3 },
  { name: 'New Balance', logo: 'https://img.logoipsum.com/308.svg', url: 'https://www.newbalance.com', rating: 4.8 },
  { name: 'New Era', logo: 'https://img.logoipsum.com/309.svg', url: 'https://www.neweracap.com', rating: 4.4 },
  { name: 'Nike', logo: 'https://img.logoipsum.com/310.svg', url: 'https://www.nike.com', rating: 4.9 },
  { name: 'Patta', logo: 'https://img.logoipsum.com/311.svg', url: 'https://www.patta.nl', rating: 4.5 },
  { name: 'Puma', logo: 'https://img.logoipsum.com/312.svg', url: 'https://puma.com', rating: 4.2 },
  { name: 'Reebok', logo: 'https://img.logoipsum.com/313.svg', url: 'https://www.reebok.com', rating: 4.1 },
  { name: 'Represent', logo: 'https://img.logoipsum.com/314.svg', url: 'https://representclo.com', rating: 4.6 },
  { name: 'Retrosuperfuture', logo: 'https://img.logoipsum.com/315.svg', url: 'https://retrosuperfuture.com', rating: 4.0 },
  { name: 'Sporty & Rich', logo: 'https://img.logoipsum.com/316.svg', url: 'https://sportyandrich.com', rating: 4.7 },
  { name: 'Saucony Originals', logo: 'https://img.logoipsum.com/317.svg', url: 'https://www.saucony.com', rating: 4.3 },
  { name: 'Sneaker Freaker', logo: 'https://img.logoipsum.com/318.svg', url: 'https://www.sneakerfreaker.com', rating: 4.8 },
  { name: 'Sneaker Lab', logo: 'https://img.logoipsum.com/319.svg', url: 'https://www.sneakerlab.com', rating: 4.1 },
  { name: 'Superkicks', logo: 'https://img.logoipsum.com/320.svg', url: 'https://www.superkicks.in', rating: 4.9 },
  { name: 'Super Plastic', logo: 'https://img.logoipsum.com/321.svg', url: 'https://superplastic.co', rating: 3.9 },
  { name: 'Thrasher', logo: 'https://img.logoipsum.com/322.svg', url: 'https://www.thrashermagazine.com', rating: 4.7 },
  { name: 'Toms', logo: 'https://img.logoipsum.com/323.svg', url: 'https://www.toms.com', rating: 4.2 },
  { name: 'Vans', logo: 'https://img.logoipsum.com/324.svg', url: 'https://www.vans.com', rating: 4.8 },
  { name: 'Suicoke', logo: 'https://img.logoipsum.com/325.svg', url: 'https://suicoke.com', rating: 4.3 },
];

export default function BrandsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow bg-white text-black py-8">
        <div className="container mx-auto px-4">
            <h1 className="text-3xl font-headline font-bold mb-8 text-center uppercase tracking-wider text-black">Brands</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {brands.map((brand) => (
                <Link href={brand.url} key={brand.name} target="_blank" rel="noopener noreferrer" className="group block">
                <div className="bg-card border border-border rounded-lg p-4 flex flex-col items-center justify-center aspect-square transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-2 h-48 w-48 mx-auto">
                    <div className="w-full h-24 relative mb-2 flex items-center justify-center">
                    <Image
                        src={brand.logo}
                        alt={`${brand.name} logo`}
                        width={128}
                        height={96}
                        className="object-contain max-w-full max-h-full rounded-md"
                        data-ai-hint={`${brand.name} logo`}
                    />
                    </div>
                    <p className="text-center font-semibold uppercase mb-2 text-white">{brand.name}</p>
                    <StarRating rating={brand.rating} />
                </div>
                </Link>
            ))}
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

    