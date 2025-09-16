import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { User, Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AccountPage() {
  const rating = 4;

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-8">
        <Card className="w-full max-w-md p-8 shadow-lg">
          <CardContent className="flex flex-col items-center text-center p-0">
            <div className="w-40 h-40 mb-6 border-4 border-primary p-1">
                <Image src="https://picsum.photos/seed/kamesh/200/200" alt="KAMESH" width={200} height={200} className="object-cover w-full h-full" data-ai-hint="male portrait" />
            </div>
            <h1 className="text-3xl font-bold">KAMESH</h1>
            <div className="text-muted-foreground mt-4 space-y-2 text-lg">
              <p>AGE: 21</p>
              <p>GENDER: MALE</p>
              <div className="flex items-center justify-center">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn("h-5 w-5", i < rating ? "text-yellow-400 fill-current" : "text-muted-foreground")} />
                ))}
              </div>
            </div>
            <Button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white w-full">
              CREATE ACCOUNT
            </Button>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
