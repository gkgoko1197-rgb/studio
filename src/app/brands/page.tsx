
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';
import { StarRating } from '@/components/star-rating';

const brands = [
  { name: 'adidas originals', logo: 'https://images.unsplash.com/photo-1658087252613-a4d09bf7a64c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxhZGlkYXMlMjBvcmlnaW5hbHMlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OXww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.adidas.com', rating: 4 },
  { name: 'Asics', logo: 'https://images.unsplash.com/photo-1660620835342-87c0e4c60800?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHxBc2ljcyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.asics.com', rating: 3 },
  { name: 'Aries', logo: 'https://images.unsplash.com/photo-1653499676737-becf2c9562c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxBcmllcyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.ariesarise.com', rating: 4.5 },
  { name: 'Almost Gods', logo: 'https://images.unsplash.com/photo-1576570474501-125cfb390d7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxBbG1vc3QlMjBHb2RzJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://almostgods.com', rating: 3.1 },
  { name: 'Billionaire Boys Club', logo: 'https://images.unsplash.com/photo-1639270600602-b53ceeb9661a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxCaWxsaW9uYWlyZSUyMEJveXMlMjBDbHViJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.bbcicecream.com', rating: 4.2 },
  { name: 'Birkenstock', logo: 'https://images.unsplash.com/photo-1741851627633-5b501aacc4ab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxCaXJrZW5zdG9jayUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc5fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.birkenstock.com', rating: 4.8 },
  { name: 'Carhartt', logo: 'https://images.unsplash.com/photo-1734888369525-8f44692f1d02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxDYXJoYXJ0dCUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.carhartt-wip.com', rating: 4.6 },
  { name: 'Clarks Originals', logo: 'https://images.unsplash.com/photo-1499147231799-a36bdf1ee3dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxDbGFya3MlMjBPcmlnaW5hbHMlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OHww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.clarksoriginals.com', rating: 3.9 },
  { name: 'Converse', logo: 'https://images.unsplash.com/photo-1725798451557-fc60db3eb6a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxDb252ZXJzZSUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc5fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.converse.com', rating: 4.7 },
  { name: 'Crocs', logo: 'https://images.unsplash.com/photo-1690664104851-88a1a8c1104e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxDcm9jcyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.crocs.com', rating: 3.5 },
  { name: 'EDWIN', logo: 'https://images.unsplash.com/photo-1695381517092-4ce2bb9569e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxFRFdJTiUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://edwin-europe.com', rating: 4.1 },
  { name: 'FARAK', logo: 'https://images.unsplash.com/photo-1669217541257-f46f1d24712a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8RkFSQUslMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OXww&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.farak.in', rating: 3.8 },
  { name: 'FDMTL', logo: 'https://images.unsplash.com/photo-1701500096456-28186c4a306d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxGRE1UTCUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'http://www.fdmtl.com', rating: 4.0 },
  { name: 'Fila', logo: 'https://images.unsplash.com/photo-1731491835100-c5886c195738?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxGaWxhJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzh8MA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.fila.com', rating: 4.3 },
  { name: 'Gaston Luga', logo: 'https://images.unsplash.com/photo-1739055548825-c55c6fa7646b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8R2FzdG9uJTIwTHVnYSUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://gastonluga.com', rating: 4.4 },
  { name: 'HUF', logo: 'https://images.unsplash.com/photo-1679111089037-366b9c77b40e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxIVUYlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OXww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://hufworldwide.com', rating: 4.1 },
  { name: 'Hypebeast', logo: 'https://images.unsplash.com/photo-1750203926704-b0556d976978?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxIeXBlYmVhc3QlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OHww&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://hypebeast.com', rating: 4.9 },
  { name: 'Icecream', logo: 'https://images.unsplash.com/photo-1596407658280-70917a251807?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxJY2VjcmVhbSUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.bbcicecream.com', rating: 3.7 },
  { name: 'Jaywalking', logo: 'https://images.unsplash.com/photo-1633758103831-501ef382c14f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxKYXl3YWxraW5nJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzh8MA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.jaywalking.co.in', rating: 3.2 },
  { name: 'Jordan', logo: 'https://images.unsplash.com/photo-1602231379138-1a3c693781c6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxKb3JkYW4lMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OHww&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.nike.com/jordan', rating: 5.0 },
  { name: 'LaMJC', logo: 'https://images.unsplash.com/photo-1739055547959-3ced17cfefff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxMYU1KQyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://lamjc.com', rating: 4.0 },
  { name: 'MM6 Maison Margiela', logo: 'https://images.unsplash.com/photo-1698209652952-6ccdcf934f13?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxNTTYlMjBNYWlzb24lMjBNYXJnaWVsYSUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.maisonmargiela.com/en-us/mm6', rating: 4.6 },
  { name: 'Naked & Famous', logo: 'https://images.unsplash.com/photo-1542624745-11eae9ff6967?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxOYWtlZCUyMHxlbnwwfHx8fDE3NTgwMTk1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.nakedandfamousdenim.com', rating: 4.2 },
  { name: 'No Problemo', logo: 'https://images.unsplash.com/photo-1560366011-01e98640d534?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxObyUyMFByb2JsZW1vJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://ariesarise.com/collections/no-problemo', rating: 4.3 },
  { name: 'New Balance', logo: 'https://images.unsplash.com/photo-1534138580379-36c57c59cf30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8TmV3JTIwQmFsYW5jZSUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc5fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.newbalance.com', rating: 4.8 },
  { name: 'New Era', logo: 'https://images.unsplash.com/photo-1746393673665-9071e0a2abd6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxOZXclMjBFcmElMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OHww&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.neweracap.com', rating: 4.4 },
  { name: 'Nike', logo: 'https://images.unsplash.com/photo-1593081891731-fda0877988da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxOaWtlJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.nike.com', rating: 4.9 },
  { name: 'Patta', logo: 'https://images.unsplash.com/photo-1584995124038-f6fe4fe869f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxQYXR0YSUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.patta.nl', rating: 4.5 },
  { name: 'Puma', logo: 'https://images.unsplash.com/photo-1740307952247-9965fe193da1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxQdW1hJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://puma.com', rating: 4.2 },
  { name: 'Reebok', logo: 'https://images.unsplash.com/photo-1653499676737-becf2c9562c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxSZWVib2slMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OHww&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.reebok.com', rating: 4.1 },
  { name: 'Represent', logo: 'https://images.unsplash.com/photo-1570566920413-fd6410fec24c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxSZXByZXNlbnQlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OXww&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://representclo.com', rating: 4.6 },
  { name: 'Retrosuperfuture', logo: 'https://images.unsplash.com/photo-1669217541257-f46f1d24712a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxSZXRyb3N1cGVyZnV0dXJlJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://retrosuperfuture.com', rating: 4.0 },
  { name: 'Sporty & Rich', logo: 'https://images.unsplash.com/photo-1597296591262-3a1229aaecec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxTcG9ydHklMjB8ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://sportyandrich.com', rating: 4.7 },
  { name: 'Saucony Originals', logo: 'https://images.unsplash.com/photo-1628760584600-6c31148991e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8U2F1Y29ueSUyME9yaWdpbmFscyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc5fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.saucony.com', rating: 4.3 },
  { name: 'Sneaker Freaker', logo: 'https://images.unsplash.com/photo-1637844528447-aee837ccfc7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxTbmVha2VyJTIwRnJlYWtlciUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.sneakerfreaker.com', rating: 4.8 },
  { name: 'Sneaker Lab', logo: 'https://images.unsplash.com/photo-1613905383527-8994ba2f9896?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8U25lYWtlciUyMExhYiUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc5fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.sneakerlab.com', rating: 4.1 },
  { name: 'Superkicks', logo: 'https://images.unsplash.com/photo-1635276733898-337844e26562?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxTdXBlcmtpY2tzJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.superkicks.in', rating: 4.9 },
  { name: 'Super Plastic', logo: 'https://images.unsplash.com/photo-1740174459713-26c0438cf391?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxTdXBlciUyMFBsYXN0aWMlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OXww&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://superplastic.co', rating: 3.9 },
  { name: 'Thrasher', logo: 'https://images.unsplash.com/photo-1616037502269-72da0baf7d71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxUaHJhc2hlciUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.thrashermagazine.com', rating: 4.7 },
  { name: 'Toms', logo: 'https://images.unsplash.com/photo-1723202594685-bc7f20d30fe7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxUb21zJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzh8MA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.toms.com', rating: 4.2 },
  { name: 'Vans', logo: 'https://images.unsplash.com/photo-1605911423367-047d97dc4f23?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8VmFucyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc5fDA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://www.vans.com', rating: 4.8 },
  { name: 'Suicoke', logo: 'https://images.unsplash.com/photo-1701500096456-28186c4a306d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxTdWljb2tlJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzh8MA&ixlib-rb-4.1.0&q=80&w=1080', url: 'https://suicoke.com', rating: 4.3 },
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
