
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';
import { StarRating } from '@/components/star-rating';

const brands = [
  { name: 'adidas originals', logo: '/images/adidas-originals-logo.jpg', url: 'https://www.adidas.com', rating: 4 },
  { name: 'Asics', logo: '/images/asics-logo.jpg', url: 'https://www.asics.com', rating: 3 },
  { name: 'Aries', logo: '/images/aries-logo.jpg', url: 'https://www.ariesarise.com', rating: 4.5 },
  { name: 'Almost Gods', logo: '/images/almost-gods-logo.jpg', url: 'https://almostgods.com', rating: 3.1 },
  { name: 'Billionaire Boys Club', logo: '/images/billionaire-boys-club-logo.jpg', url: 'https://www.bbcicecream.com', rating: 4.2 },
  { name: 'Birkenstock', logo: '/images/birkenstock-logo.jpg', url: 'https://www.birkenstock.com', rating: 4.8 },
  { name: 'Carhartt', logo: '/images/carhartt-logo.jpg', url: 'https://www.carhartt-wip.com', rating: 4.6 },
  { name: 'Clarks Originals', logo: '/images/clarks-originals-logo.jpg', url: 'https://www.clarksoriginals.com', rating: 3.9 },
  { name: 'Converse', logo: '/images/converse-logo.jpg', url: 'https://www.converse.com', rating: 4.7 },
  { name: 'Crocs', logo: '/images/crocs-logo.jpg', url: 'https://www.crocs.com', rating: 3.5 },
  { name: 'EDWIN', logo: '/images/edwin-logo.jpg', url: 'https://edwin-europe.com', rating: 4.1 },
  { name: 'FARAK', logo: '/images/farak-logo.jpg', url: 'https://www.farak.in', rating: 3.8 },
  { name: 'FDMTL', logo: '/images/fdmtl-logo.jpg', url: 'http://www.fdmtl.com', rating: 4.0 },
  { name: 'Fila', logo: '/images/fila-logo.jpg', url: 'https://www.fila.com', rating: 4.3 },
  { name: 'Gaston Luga', logo: '/images/gaston-luga-logo.jpg', url: 'https://gastonluga.com', rating: 4.4 },
  { name: 'HUF', logo: '/images/huf-logo.jpg', url: 'https://hufworldwide.com', rating: 4.1 },
  { name: 'Hypebeast', logo: '/images/hypebeast-logo.jpg', url: 'https://hypebeast.com', rating: 4.9 },
  { name: 'Icecream', logo: '/images/icecream-logo.jpg', url: 'https://www.bbcicecream.com', rating: 3.7 },
  { name: 'Jaywalking', logo: '/images/jaywalking-logo.jpg', url: 'https://www.jaywalking.co.in', rating: 3.2 },
  { name: 'Jordan', logo: '/images/jordan-logo.jpg', url: 'https://www.nike.com/jordan', rating: 5.0 },
  { name: 'LaMJC', logo: '/images/lamjc-logo.jpg', url: 'https://lamjc.com', rating: 4.0 },
  { name: 'MM6 Maison Margiela', logo: '/images/mm6-maison-margiela-logo.jpg', url: 'https://www.maisonmargiela.com/en-us/mm6', rating: 4.6 },
  { name: 'Naked & Famous', logo: '/images/naked-and-famous-logo.jpg', url: 'https://www.nakedandfamousdenim.com', rating: 4.2 },
  { name: 'No Problemo', logo: '/images/no-problemo-logo.jpg', url: 'https://ariesarise.com/collections/no-problemo', rating: 4.3 },
  { name: 'New Balance', logo: '/images/new-balance-logo.jpg', url: 'https://www.newbalance.com', rating: 4.8 },
  { name: 'New Era', logo: '/images/new-era-logo.jpg', url: 'https://www.neweracap.com', rating: 4.4 },
  { name: 'Nike', logo: '/images/nike-logo.jpg', url: 'https://www.nike.com', rating: 4.9 },
  { name: 'Patta', logo: '/images/patta-logo.jpg', url: 'https://www.patta.nl', rating: 4.5 },
  { name: 'Puma', logo: '/images/puma-logo.jpg', url: 'https://puma.com', rating: 4.2 },
  { name: 'Reebok', logo: '/images/reebok-logo.jpg', url: 'https://www.reebok.com', rating: 4.1 },
  { name: 'Represent', logo: '/images/represent-logo.jpg', url: 'https://representclo.com', rating: 4.6 },
  { name: 'Retrosuperfuture', logo: '/images/retrosuperfuture-logo.jpg', url: 'https://retrosuperfuture.com', rating: 4.0 },
  { name: 'Sporty & Rich', logo: '/images/sporty-and-rich-logo.jpg', url: 'https://sportyandrich.com', rating: 4.7 },
  { name: 'Saucony Originals', logo: '/images/saucony-originals-logo.jpg', url: 'https://www.saucony.com', rating: 4.3 },
  { name: 'Sneaker Freaker', logo: '/images/sneaker-freaker-logo.jpg', url: 'https://www.sneakerfreaker.com', rating: 4.8 },
  { name: 'Sneaker Lab', logo: '/images/sneaker-lab-logo.jpg', url: 'https://www.sneakerlab.com', rating: 4.1 },
  { name: 'Superkicks', logo: '/images/superkicks-logo.jpg', url: 'https://www.superkicks.in', rating: 4.9 },
  { name: 'Super Plastic', logo: '/images/super-plastic-logo.jpg', url: 'https://superplastic.co', rating: 3.9 },
  { name: 'Thrasher', logo: '/images/thrasher-logo.jpg', url: 'https://www.thrashermagazine.com', rating: 4.7 },
  { name: 'Toms', logo: '/images/toms-logo.jpg', url: 'https://www.toms.com', rating: 4.2 },
  { name: 'Vans', logo: '/images/vans-logo.jpg', url: 'https://www.vans.com', rating: 4.8 },
  { name: 'Suicoke', logo: '/images/suicoke-logo.jpg', url: 'https://suicoke.com', rating: 4.3 },
];

export default function BrandsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow bg-white text-black py-8">
        <div className="container mx-auto px-4">
            <h1 className="text-3xl font-headline font-bold mb-8 text-center uppercase tracking-wider text-white">Brands</h1>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {brands.map((brand) => (
                <Link href={brand.url} key={brand.name} target="_blank" rel="noopener noreferrer" className="group">
                <div className="bg-card border border-border rounded-lg p-4 flex flex-col items-center justify-center aspect-square transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1 h-48 w-48 mx-auto">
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
