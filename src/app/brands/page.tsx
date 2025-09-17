
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';
import { StarRating } from '@/components/star-rating';

const brands = [
  { name: 'adidas originals', logo: '/images/brand-adidas-originals.jpg', url: 'https://www.adidas.com', rating: 4 },
  { name: 'Asics', logo: '/images/brand-asics.jpg', url: 'https://www.asics.com', rating: 3 },
  { name: 'Aries', logo: '/images/brand-aries.jpg', url: 'https://www.ariesarise.com', rating: 4.5 },
  { name: 'Almost Gods', logo: '/images/brand-almost-gods.jpg', url: 'https://almostgods.com', rating: 3.1 },
  { name: 'Billionaire Boys Club', logo: '/images/brand-billionaire-boys-club.jpg', url: 'https://www.bbcicecream.com', rating: 4.2 },
  { name: 'Birkenstock', logo: '/images/brand-birkenstock.jpg', url: 'https://www.birkenstock.com', rating: 4.8 },
  { name: 'Carhartt', logo: '/images/brand-carhartt.jpg', url: 'https://www.carhartt-wip.com', rating: 4.6 },
  { name: 'Clarks Originals', logo: '/images/brand-clarks-originals.jpg', url: 'https://www.clarksoriginals.com', rating: 3.9 },
  { name: 'Converse', logo: '/images/brand-converse.jpg', url: 'https://www.converse.com', rating: 4.7 },
  { name: 'Crocs', logo: '/images/brand-crocs.jpg', url: 'https://www.crocs.com', rating: 3.5 },
  { name: 'EDWIN', logo: '/images/brand-edwin.jpg', url: 'https://edwin-europe.com', rating: 4.1 },
  { name: 'FARAK', logo: '/images/brand-farak.jpg', url: 'https://www.farak.in', rating: 3.8 },
  { name: 'FDMTL', logo: '/images/brand-fdmtl.jpg', url: 'http://www.fdmtl.com', rating: 4.0 },
  { name: 'Fila', logo: '/images/brand-fila.jpg', url: 'https://www.fila.com', rating: 4.3 },
  { name: 'Gaston Luga', logo: '/images/brand-gaston-luga.jpg', url: 'https://gastonluga.com', rating: 4.4 },
  { name: 'HUF', logo: '/images/brand-huf.jpg', url: 'https://hufworldwide.com', rating: 4.1 },
  { name: 'Hypebeast', logo: '/images/brand-hypebeast.jpg', url: 'https://hypebeast.com', rating: 4.9 },
  { name: 'Icecream', logo: '/images/brand-icecream.jpg', url: 'https://www.bbcicecream.com', rating: 3.7 },
  { name: 'Jaywalking', logo: '/images/brand-jaywalking.jpg', url: 'https://www.jaywalking.co.in', rating: 3.2 },
  { name: 'Jordan', logo: '/images/brand-jordan.jpg', url: 'https://www.nike.com/jordan', rating: 5.0 },
  { name: 'LaMJC', logo: '/images/brand-lamjc.jpg', url: 'https://lamjc.com', rating: 4.0 },
  { name: 'MM6 Maison Margiela', logo: '/images/brand-mm6-maison-margiela.jpg', url: 'https://www.maisonmargiela.com/en-us/mm6', rating: 4.6 },
  { name: 'Naked & Famous', logo: '/images/brand-naked-and-famous.jpg', url: 'https://www.nakedandfamousdenim.com', rating: 4.2 },
  { name: 'No Problemo', logo: '/images/brand-no-problemo.jpg', url: 'https://ariesarise.com/collections/no-problemo', rating: 4.3 },
  { name: 'New Balance', logo: '/images/brand-new-balance.jpg', url: 'https://www.newbalance.com', rating: 4.8 },
  { name: 'New Era', logo: '/images/brand-new-era.jpg', url: 'https://www.neweracap.com', rating: 4.4 },
  { name: 'Nike', logo: '/images/brand-nike.jpg', url: 'https://www.nike.com', rating: 4.9 },
  { name: 'Patta', logo: '/images/brand-patta.jpg', url: 'https://www.patta.nl', rating: 4.5 },
  { name: 'Puma', logo: '/images/brand-puma.jpg', url: 'https://puma.com', rating: 4.2 },
  { name: 'Reebok', logo: '/images/brand-reebok.jpg', url: 'https://www.reebok.com', rating: 4.1 },
  { name: 'Represent', logo: '/images/brand-represent.jpg', url: 'https://representclo.com', rating: 4.6 },
  { name: 'Retrosuperfuture', logo: '/images/brand-retrosuperfuture.jpg', url: 'https://retrosuperfuture.com', rating: 4.0 },
  { name: 'Sporty & Rich', logo: '/images/brand-sporty-and-rich.jpg', url: 'https://sportyandrich.com', rating: 4.7 },
  { name: 'Saucony Originals', logo: '/images/brand-saucony-originals.jpg', url: 'https://www.saucony.com', rating: 4.3 },
  { name: 'Sneaker Freaker', logo: '/images/brand-sneaker-freaker.jpg', url: 'https://www.sneakerfreaker.com', rating: 4.8 },
  { name: 'Sneaker Lab', logo: '/images/brand-sneaker-lab.jpg', url: 'https://www.sneakerlab.com', rating: 4.1 },
  { name: 'Superkicks', logo: '/images/brand-superkicks.jpg', url: 'https://www.superkicks.in', rating: 4.9 },
  { name: 'Super Plastic', logo: '/images/brand-super-plastic.jpg', url: 'https://superplastic.co', rating: 3.9 },
  { name: 'Thrasher', logo: '/images/brand-thrasher.jpg', url: 'https://www.thrashermagazine.com', rating: 4.7 },
  { name: 'Toms', logo: '/images/brand-toms.jpg', url: 'https://www.toms.com', rating: 4.2 },
  { name: 'Vans', logo: '/images/brand-vans.jpg', url: 'https://www.vans.com', rating: 4.8 },
  { name: 'Suicoke', logo: '/images/brand-suicoke.jpg', url: 'https://suicoke.com', rating: 4.3 },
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
