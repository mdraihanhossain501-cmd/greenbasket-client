'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { GoogleLogin } from '@react-oauth/google';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { useAuth } from '@/context/AuthContext';
import { getErrorMessage } from '@/lib/api';
import { getDashboardPath } from '@/lib/roles';
import AuthCard from '@/components/auth/AuthCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const DEMOS = [
  { label: 'Customer', email: 'customer@greenbasket.com', password: 'Customer123' },
  { label: 'Manager', email: 'manager@greenbasket.com', password: 'Manager123' },
  { label: 'Admin', email: 'admin@greenbasket.com', password: 'Admin123' },
];

export default function LoginForm() {
  const { user, loading, login, googleLogin } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [show, setShow] = useState(false);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { email: '', password: '' } });

  useEffect(() => {
    if (loading || !user) return;
    const redirect = params.get('redirect');
    const safe = redirect && redirect.startsWith('/') && !redirect.startsWith('//');
    router.replace(safe ? redirect : getDashboardPath(user.role));
  }, [loading, user, params, router]);

  const onSubmit = async (values) => {
    try {
      const u = await login(values);
      toast.success(`Welcome back, ${u.name.split(' ')[0]}!`);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Login failed'));
    }
  };

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to your GreenBasket account"
      footer={<>New to GreenBasket? <Link href="/register" className="font-semibold text-primary hover:underline">Create an account</Link></>}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <div className="space-y-1.5">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email}
            {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="password">Password</Label>
            <Link href="/forgot-password" className="text-xs text-primary hover:underline">Forgot password?</Link>
          </div>
          <div className="relative">
            <Input id="password" type={show ? 'text' : 'password'} autoComplete="current-password" placeholder="Your password" className="pr-10" aria-invalid={!!errors.password}
              {...register('password', { required: 'Password is required' })} />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Log in
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" /> OR <span className="h-px flex-1 bg-border" />
      </div>

      <div className="flex justify-center">
        <GoogleLogin
          onSuccess={async ({ credential }) => {
            try {
              const u = await googleLogin(credential);
              toast.success(`Welcome, ${u.name.split(' ')[0]}!`);
            } catch (err) {
              toast.error(getErrorMessage(err, 'Google sign-in failed'));
            }
          }}
          onError={() => toast.error('Google sign-in was cancelled or failed')}
        />
      </div>

      <div className="mt-6 rounded-xl bg-muted/60 p-3">
        <p className="mb-2 text-center text-xs font-medium text-muted-foreground">Demo accounts (click to fill)</p>
        <div className="flex gap-2">
          {DEMOS.map((d) => (
            <Button key={d.label} type="button" variant="outline" size="sm" className="flex-1"
              onClick={() => { setValue('email', d.email); setValue('password', d.password); }}>
              {d.label}
            </Button>
          ))}
        </div>
      </div>
    </AuthCard>
  );
}
