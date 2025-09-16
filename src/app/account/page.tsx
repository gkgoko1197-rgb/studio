import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { User, Edit } from 'lucide-react';

export default function AccountPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center px-4 py-8">
        <Card className="w-full max-w-md p-8 shadow-lg">
          <CardContent className="flex flex-col items-center text-center p-0">
            <Avatar className="w-32 h-32 mb-6 border-4 border-primary">
              <AvatarImage src="https://picsum.photos/seed/kamesh/200/200" alt="KAMESH" data-ai-hint="male portrait" />
              <AvatarFallback>
                <User className="w-16 h-16" />
              </AvatarFallback>
            </Avatar>
            <h1 className="text-3xl font-bold">KAMESH</h1>
            <div className="text-muted-foreground mt-4 space-y-2 text-lg">
              <p>21 years old</p>
              <p>Male</p>
              <p>7 Purchases</p>
            </div>
            <Button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white w-full">
              <Edit className="mr-2 h-4 w-4" /> Edit Profile
            </Button>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
