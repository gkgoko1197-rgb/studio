
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import Image from 'next/image';
import { StarRating } from '@/components/star-rating';

const brands = [
  { name: 'adidas originals', logo: 'https://images.unsplash.com/photo-1635410735781-db4deb527c43?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8YWRpZGFzJTIwb3JpZ2luYWxzJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.adidas.com', rating: 4 },
  { name: 'Asics', logo: 'https://images.unsplash.com/photo-1750816204148-5d02aff367cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxBc2ljcyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.asics.com', rating: 3 },
  { name: 'Aries', logo: 'https://images.unsplash.com/photo-1739055547959-3ced17cfefff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8QXJpZXMlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OHww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.ariesarise.com', rating: 4.5 },
  { name: 'Almost Gods', logo: 'https://images.unsplash.com/photo-1468528885091-58bab38a6632?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxBbG1vc3QlMjBHb2RzJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://almostgods.com', rating: 3.1 },
  { name: 'Billionaire Boys Club', logo: 'https://images.unsplash.com/photo-1639270600602-b53ceeb9661a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxCaWxsaW9uYWlyZSUyMEJveXMlMjBDbHViJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.bbcicecream.com', rating: 4.2 },
  { name: 'Birkenstock', logo: 'https://images.unsplash.com/photo-1635070636690-d887c1a77e7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxCaXJrZW5zdG9jayUyMGxvZ298ZW58MHx8fHwxNzU4MTExOTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.birkenstock.com', rating: 4.8 },
  { name: 'Carhartt', logo: 'https://images.unsplash.com/photo-1701500096456-28186c4a306d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxDYXJoYXJ0dCUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.carhartt-wip.com', rating: 4.6 },
  { name: 'Clarks Originals', logo: 'https://images.unsplash.com/photo-1676822167427-9b9a4f3aa58e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxDbGFya3MlMjBPcmlnaW5hbHMlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OHww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.clarksoriginals.com', rating: 3.9 },
  { name: 'Converse', logo: 'https://images.unsplash.com/photo-1725798451557-fc60db3eb6a2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxDb252ZXJzZSUyMGxvZ298ZW58MHx8fHwxNzU4MTExOTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.converse.com', rating: 4.7 },
  { name: 'Crocs', logo: 'https://images.unsplash.com/photo-1746727779421-ca6a7ae6cee6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxDcm9jcyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.crocs.com', rating: 3.5 },
  { name: 'EDWIN', logo: 'https://images.unsplash.com/photo-1621440318357-3e3c94221a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxFRFdJTiUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://edwin-europe.com', rating: 4.1 },
  { name: 'FARAK', logo: 'https://images.unsplash.com/photo-1693891156257-dd6e94199a20?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxGQVJBSyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc5fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.farak.in', rating: 3.8 },
  { name: 'FDMTL', logo: 'https://images.unsplash.com/photo-1686140386811-099f53c0dd54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxGRE1UTCUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'http://www.fdmtl.com', rating: 4.0 },
  { name: 'Fila', logo: 'https://images.unsplash.com/photo-1750079521605-9ac6f0edd902?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxGaWxhJTIwbG9nb3xlbnwwfHx8fDE3NTgxMTE5NDh8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.fila.com', rating: 4.3 },
  { name: 'Gaston Luga', logo: 'https://images.unsplash.com/photo-1739055548825-c55c6fa7646b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8R2FzdG9uJTIwTHVnYSUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://gastonluga.com', rating: 4.4 },
  { name: 'HUF', logo: 'https://images.unsplash.com/photo-1688287632666-fc1ffd205982?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxIVUYlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OXww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://hufworldwide.com', rating: 4.1 },
  { name: 'Hypebeast', logo: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxIeXBlYmVhc3QlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OHww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://hypebeast.com', rating: 4.9 },
  { name: 'Icecream', logo: 'https://images.unsplash.com/photo-1648962492952-e50aa990cfdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxJY2VjcmVhbSUyMGxvZ298ZW58MHx8fHwxNzU4MTExOTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.bbcicecream.com', rating: 3.7 },
  { name: 'Jaywalking', logo: 'https://images.unsplash.com/photo-1546230411-78026b279dff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxKYXl3YWxraW5nJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.jaywalking.co.in', rating: 3.2 },
  { name: 'Jordan', logo: 'https://images.unsplash.com/photo-1602231379910-61381b308c2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxKb3JkYW4lMjBsb2dvfGVufDB8fHx8MTc1ODExMTk0OXww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.nike.com/jordan', rating: 5.0 },
  { name: 'LaMJC', logo: 'https://images.unsplash.com/photo-1739055547874-4fe440a2bfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxMYU1KQyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://lamjc.com', rating: 4.0 },
  { name: 'MM6 Maison Margiela', logo: 'https://images.unsplash.com/photo-1700769119909-e17037e1ec17?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxNTTYlMjBNYWlzb24lMjBNYXJnaWVsYSUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.maisonmargiela.com/en-us/mm6', rating: 4.6 },
  { name: 'Naked & Famous', logo: 'https://images.unsplash.com/photo-1584090170129-4d74e3634910?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxOYWtlZCUyMHxlbnwwfHx8fDE3NTgwMTk1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.nakedandfamousdenim.com', rating: 4.2 },
  { name: 'No Problemo', logo: 'https://images.unsplash.com/photo-1570695757768-69ffe184d4b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxObyUyMFByb2JsZW1vJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://ariesarise.com/collections/no-problemo', rating: 4.3 },
  { name: 'New Balance', logo: 'https://images.unsplash.com/photo-1713471288083-d67cf693f448?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxOZXclMjBCYWxhbmNlJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.newbalance.com', rating: 4.8 },
  { name: 'New Era', logo: 'https://images.unsplash.com/photo-1669217541257-f46f1d24712a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxOZXclMjBFcmElMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OHww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.neweracap.com', rating: 4.4 },
  { name: 'Nike', logo: 'https://images.unsplash.com/photo-1644338912375-f46319e7bf5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxOaWtlJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.nike.com', rating: 4.9 },
  { name: 'Patta', logo: 'https://images.unsplash.com/photo-1752079433289-64589b440f87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxQYXR0YSUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.patta.nl', rating: 4.5 },
  { name: 'Puma', logo: 'https://images.unsplash.com/photo-1713944183657-6f189d0ce39d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxQdW1hJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://puma.com', rating: 4.2 },
  { name: 'Reebok', logo: 'https://images.unsplash.com/photo-1700700736043-aa02d4678699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxSZWVib2slMjBsb2dvfGVufDB8fHx8MTc1ODExMTk0OHww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.reebok.com', rating: 4.1 },
  { name: 'Represent', logo: 'https://images.unsplash.com/photo-1613191662892-ff0f975fe033?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxSZXByZXNlbnQlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OXww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://representclo.com', rating: 4.6 },
  { name: 'Retrosuperfuture', logo: 'https://images.unsplash.com/photo-1621440318357-3e3c94221a1c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8UmV0cm9zdXBlcmZ1dHVyZSUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc5fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://retrosuperfuture.com', rating: 4.0 },
  { name: 'Sporty & Rich', logo: 'https://images.unsplash.com/photo-1533550408991-7400fd7df103?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxTcG9ydHklMjB8ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://sportyandrich.com', rating: 4.7 },
  { name: 'Saucony Originals', logo: 'https://images.unsplash.com/photo-1739055547959-3ced17cfefff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxTYXVjb255JTIwT3JpZ2luYWxzJTIwbG9nb3xlbnwwfHx8fDE3NTgxMTE5NDl8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.saucony.com', rating: 4.3 },
  { name: 'Sneaker Freaker', logo: 'https://images.unsplash.com/photo-1596727673623-ba2643d59f1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxTbmVha2VyJTIwRnJlYWtlciUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.sneakerfreaker.com', rating: 4.8 },
  { name: 'Sneaker Lab', logo: 'https://images.unsplash.com/photo-1637844528447-aee837ccfc7f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxTbmVha2VyJTIwTGFiJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.sneakerlab.com', rating: 4.1 },
  { name: 'Superkicks', logo: 'https://images.unsplash.com/photo-1514516185439-107172e42c44?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8U3VwZXJraWNrcyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc5fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.superkicks.in', rating: 4.9 },
  { name: 'Super Plastic', logo: 'https://images.unsplash.com/photo-1660071155921-7204712d7d1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxTdXBlciUyMFBsYXN0aWMlMjBsb2dvfGVufDB8fHx8MTc1ODExMTk0OHww&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://superplastic.co', rating: 3.9 },
  { name: 'Thrasher', logo: 'https://images.unsplash.com/photo-1681371082940-d99142010e03?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxUaHJhc2hlciUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.thrashermagazine.com', rating: 4.7 },
  { name: 'Toms', logo: 'https://images.unsplash.com/photo-1582775466275-fbc0e514f4a7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxUb21zJTIwbG9nb3xlbnwwfHx8fDE3NTgxMTE5NDh8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.toms.com', rating: 4.2 },
  { name: 'Vans', logo: 'https://images.unsplash.com/photo-1652954708817-692efcbae8a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxWYW5zJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://www.vans.com', rating: 4.8 },
  { name: 'Suicoke', logo: 'https://images.unsplash.com/photo-1613905383527-8994ba2f9896?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxTdWljb2tlJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzh8MA&ixlib=rb-4.1.0&q=80&w=1080', url: 'https://suicoke.com', rating: 4.3 },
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

    