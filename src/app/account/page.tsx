
'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Checkbox } from '@/components/ui/checkbox';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import { User, Lock } from 'lucide-react';
import Link from 'next/link';
import { ForgotPasswordModal } from '@/components/forgot-password-modal';

const loginSchema = z.object({
  username: z.string().min(1, 'Username is required.'),
  password: z.string().min(1, 'Password is required.'),
  rememberMe: z.boolean().default(false),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function AccountPage() {
  const { toast } = useToast();
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [isForgotPasswordModalOpen, setIsForgotPasswordModalOpen] = useState(false);

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: '',
      password: '',
      rememberMe: false,
    },
  });

  function onSubmit(data: LoginFormValues) {
    console.log(data);
    toast({
      title: "SUCCESSFULLY SIGNED IN",
      variant: 'default',
      className: 'bg-green-600 text-white border-green-600'
    });
    router.push('/');
  }

  return (
    <>
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow flex items-center justify-center p-4">
        <div className="w-full max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 rounded-lg shadow-2xl overflow-hidden">
          {/* Left Side */}
          <div className="bg-blue-600 text-white p-12 flex flex-col justify-center items-start relative overflow-hidden">
            <div className="absolute -bottom-20 -left-20 w-48 h-48 bg-blue-500 rounded-full opacity-50"></div>
            <div className="absolute -top-10 -right-20 w-64 h-64 bg-blue-500 rounded-full opacity-50"></div>
            <h1 className="text-4xl font-bold mb-4">WELCOME</h1>
            <h2 className="text-xl mb-4">YOUR HEADLINE NAME</h2>
            <p className="text-blue-100">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco.
            </p>
          </div>

          {/* Right Side - Sign In Form */}
          <div className="bg-card p-12">
            <h2 className="text-3xl font-bold mb-2">Sign in</h2>
            <p className="text-muted-foreground mb-8">Lorem ipsum dolor sit amet, consectetuer adipiscing elit</p>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="sr-only">User Name</FormLabel>
                      <FormControl>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                          <Input placeholder="User Name" {...field} className="pl-10 h-12" />
                        </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="password"
                  render={({ field }) => (
                    <FormItem>
                       <FormLabel className="sr-only">Password</FormLabel>
                      <FormControl>
                         <div className="relative">
                            <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                            <Input 
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Password" 
                                {...field} 
                                className="pl-10 pr-20 h-12" />
                            <Button 
                                type="button" 
                                variant="link" 
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-2 top-1/2 -translate-y-1/2 text-primary hover:no-underline"
                            >
                                {showPassword ? 'HIDE' : 'SHOW'}
                            </Button>
                         </div>
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <div className="flex items-center justify-between">
                     <FormField
                        control={form.control}
                        name="rememberMe"
                        render={({ field }) => (
                            <FormItem className="flex items-center space-x-2">
                            <FormControl>
                                <Checkbox
                                checked={field.value}
                                onCheckedChange={field.onChange}
                                />
                            </FormControl>
                            <FormLabel className="text-sm font-normal !mt-0">
                                Remember me
                            </FormLabel>
                            </FormItem>
                        )}
                    />
                    <Button variant="link" onClick={() => setIsForgotPasswordModalOpen(true)} className="text-sm text-primary hover:underline p-0">
                      Forgot Password?
                    </Button>
                </div>

                <Button type="submit" size="lg" className="w-full bg-blue-700 hover:bg-blue-800 text-lg font-bold">
                    Sign in
                </Button>
                 <div className="relative my-6">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">Or</span>
                    </div>
                </div>

                 <Button variant="outline" size="lg" className="w-full text-lg">
                    Sign in with other
                </Button>
                <p className="text-center text-sm text-muted-foreground mt-8">
                    Don't have an account?{' '}
                    <Link href="#" className="font-semibold text-primary hover:underline">
                        Sign Up
                    </Link>
                </p>
              </form>
            </Form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
    <ForgotPasswordModal
        isOpen={isForgotPasswordModalOpen}
        onOpenChange={setIsForgotPasswordModalOpen}
      />
    </>
  );
}
