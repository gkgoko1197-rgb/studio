
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';

const brands = [
  { name: 'adidas originals', logo: 'https://picsum.photos/seed/adidas/200/100', url: 'https://www.adidas.com' },
  { name: 'Asics', logo: 'https://picsum.photos/seed/asics/200/100', url: 'https://www.asics.com' },
  { name: 'Aries', logo: 'https://picsum.photos/seed/aries/200/100', url: 'https://www.ariesarise.com' },
  { name: 'Almost Gods', logo: 'https://picsum.photos/seed/almostgods/200/100', url: 'https://almostgods.com' },
  { name: 'Billionaire Boys Club', logo: 'https://picsum.photos/seed/bbc/200/100', url: 'https://www.bbcicecream.com' },
  { name: 'Birkenstock', logo: 'https://picsum.photos/seed/birkenstock/200/100', url: 'https://www.birkenstock.com' },
  { name: 'Carhartt', logo: 'https://picsum.photos/seed/carhartt/200/100', url: 'https://www.carhartt-wip.com' },
  { name: 'Clarks Originals', logo: 'https://picsum.photos/seed/clarks/200/100', url: 'https://www.clarksoriginals.com' },
  { name: 'Converse', logo: 'https://picsum.photos/seed/converse/200/100', url: 'https://www.converse.com' },
  { name: 'Crocs', logo: 'https://picsum.photos/seed/crocs/200/100', url: 'https://www.crocs.com' },
  { name: 'EDWIN', logo: 'https://picsum.photos/seed/edwin/200/100', url: 'https://edwin-europe.com' },
  { name: 'FARAK', logo: 'https://picsum.photos/seed/farak/200/100', url: 'https://www.farak.in' },
  { name: 'FDMTL', logo: 'https://picsum.photos/seed/fdmtl/200/100', url: 'http://www.fdmtl.com' },
  { name: 'Fila', logo: 'https://picsum.photos/seed/fila/200/100', url: 'https://www.fila.com' },
  { name: 'Gaston Luga', logo: 'https://picsum.photos/seed/gastonluga/200/100', url: 'https://gastonluga.com' },
  { name: 'HUF', logo: 'https://picsum.photos/seed/huf/200/100', url: 'https://hufworldwide.com' },
  { name: 'Hypebeast', logo: 'https://picsum.photos/seed/hypebeast/200/100', url: 'https://hypebeast.com' },
  { name: 'Icecream', logo: 'https://picsum.photos/seed/icecream/200/100', url: 'https://www.bbcicecream.com' },
  { name: 'Jaywalking', logo: 'https://picsum.photos/seed/jaywalking/200/100', url: 'https://www.jaywalking.co.in' },
  { name: 'Jordan', logo: 'https://picsum.photos/seed/jordan/200/100', url: 'https://www.nike.com/jordan' },
  { name: 'LaMJC', logo: 'https://picsum.photos/seed/lamjc/200/100', url: 'https://lamjc.com' },
  { name: 'MM6 Maison Margiela', logo: 'https://picsum.photos/seed/mm6/200/100', url: 'https://www.maisonmargiela.com/en-us/mm6' },
  { name: 'Naked & Famous', logo: 'https://picsum.photos/seed/nakedfamous/200/100', url: 'https://www.nakedandfamousdenim.com' },
  { name: 'No Problemo', logo: 'https://picsum.photos/seed/noproblemo/200/100', url: 'https://ariesarise.com/collections/no-problemo' },
  { name: 'New Balance', logo: 'https://picsum.photos/seed/newbalance/200/100', url: 'https://www.newbalance.com' },
  { name: 'New Era', logo: 'https://picsum.photos/seed/newera/200/100', url: 'https://www.neweracap.com' },
  { name: 'Nike', logo: 'https://picsum.photos/seed/nike/200/100', url: 'https://www.nike.com' },
  { name: 'Patta', logo: 'https://picsum.photos/seed/patta/200/100', url: 'https://www.patta.nl' },
  { name: 'Puma', logo: 'https://picsum.photos/seed/puma/200/100', url: 'https://puma.com' },
  { name: 'Reebok', logo: 'https://picsum.photos/seed/reebok/200/100', url: 'https://www.reebok.com' },
  { name: 'Represent', logo: 'https://picsum.photos/seed/represent/200/100', url: 'https://representclo.com' },
  { name: 'Retrosuperfuture', logo: 'https://picsum.photos/seed/retrosuperfuture/200/100', url: 'https://retrosuperfuture.com' },
  { name: 'Sporty & Rich', logo: 'https://picsum.photos/seed/sportyrich/200/100', url: 'https://sportyandrich.com' },
  { name: 'Saucony Originals', logo: 'https://picsum.photos/seed/saucony/200/100', url: 'https://www.saucony.com' },
  { name: 'Sneaker Freaker', logo: 'https://picsum.photos/seed/sneakerfreaker/200/100', url: 'https://www.sneakerfreaker.com' },
  { name: 'Sneaker Lab', logo: 'https://picsum.photos/seed/sneakerlab/200/100', url: 'https://www.sneakerlab.com' },
  { name: 'Superkicks', logo: 'https://picsum.photos/seed/superkicks/200/100', url: 'https://www.superkicks.in' },
  { name: 'Super Plastic', logo: 'https://picsum.photos/seed/superplastic/200/100', url: 'https://superplastic.co' },
  { name: 'Thrasher', logo: 'https://picsum.photos/seed/thrasher/200/100', url: 'https://www.thrashermagazine.com' },
  { name: 'Toms', logo: 'https://picsum.photos/seed/toms/200/100', url: 'https://www.toms.com' },
  { name: 'Vans', logo: 'https://picsum.photos/seed/vans/200/100', url: 'https://www.vans.com' },
  { name: 'Suicoke', logo: 'https://picsum.photos/seed/suicoke/200/100', url: 'https://suicoke.com' },
];

export default function BrandsPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8 text-center">Brands</h1>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {brands.map((brand) => (
            <Link href={brand.url} key={brand.name} target="_blank" rel="noopener noreferrer" className="group">
              <div className="bg-card border border-border rounded-lg p-4 flex flex-col items-center justify-center aspect-square transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:-translate-y-1">
                <div className="w-full h-24 relative mb-4">
                  <Image
                    src={brand.logo}
                    alt={`${brand.name} logo`}
                    fill
                    sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 20vw"
                    className="object-contain"
                    data-ai-hint={`${brand.name} logo`}
                  />
                </div>
                <p className="text-center font-semibold capitalize">{brand.name}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
