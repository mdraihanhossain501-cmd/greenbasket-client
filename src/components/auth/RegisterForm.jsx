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

const ROLE_OPTIONS = [
  { value: 'customer', title: 'Customer', text: 'Shop groceries from local stores' },
  { value: 'manager', title: 'Store Manager', text: 'Run your own store and sell products' },
];

export default function RegisterForm() {
  const { user, loading, register: signUp, googleLogin } = useAuth();
  const router = useRouter();
  const params = useSearchParams();
  const [show, setShow] = useState(false);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { name: '', email: '', photoURL: '', password: '', role: 'customer' } });
  const role = watch('role');

  useEffect(() => {
    if (loading || !user) return;
    const redirect = params.get('redirect');
    const safe = redirect && redirect.startsWith('/') && !redirect.startsWith('//');
    router.replace(safe ? redirect : getDashboardPath(user.role));
  }, [loading, user, params, router]);

  const onSubmit = async (values) => {
    try {
      const u = await signUp(values);
      toast.success(`Welcome to GreenBasket, ${u.name.split(' ')[0]}!`);
    } catch (err) {
      toast.error(getErrorMessage(err, 'Registration failed'));
    }
  };

  const field = 'space-y-1.5';
  const error = (e) => e && <p className="text-xs text-destructive">{e.message}</p>;

  return (
    <AuthCard
      title="Create your account"
      subtitle="Join GreenBasket in less than a minute"
      footer={<>Already have an account? <Link href="/login" className="font-semibold text-primary hover:underline">Log in</Link></>}
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <fieldset className="grid grid-cols-2 gap-3">
          <legend className="sr-only">Account type</legend>
          {ROLE_OPTIONS.map((r) => (
            <label key={r.value}
              className={`cursor-pointer rounded-xl border p-3 text-sm transition ${role === r.value ? 'border-primary bg-primary/5 ring-1 ring-primary' : 'hover:border-primary/40'}`}>
              <input type="radio" value={r.value} className="sr-only" {...register('role')} />
              <span className="block font-semibold">{r.title}</span>
              <span className="mt-0.5 block text-xs text-muted-foreground">{r.text}</span>
            </label>
          ))}
        </fieldset>

        <div className={field}>
          <Label htmlFor="name">Full name</Label>
          <Input id="name" autoComplete="name" placeholder="Your name" aria-invalid={!!errors.name}
            {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'Name must be at least 2 characters' } })} />
          {error(errors.name)}
        </div>

        <div className={field}>
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={!!errors.email}
            {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
          {error(errors.email)}
        </div>

        <div className={field}>
          <Label htmlFor="photoURL">Photo URL <span className="text-muted-foreground">(optional)</span></Label>
          <Input id="photoURL" placeholder="https://..." aria-invalid={!!errors.photoURL}
            {...register('photoURL', { validate: (v) => !v || /^https?:\/\/.+/i.test(v) || 'Enter a valid image URL' })} />
          {error(errors.photoURL)}
        </div>

        <div className={field}>
          <Label htmlFor="password">Password</Label>
          <div className="relative">
            <Input id="password" type={show ? 'text' : 'password'} autoComplete="new-password" placeholder="At least 6 characters" className="pr-10" aria-invalid={!!errors.password}
              {...register('password', {
                required: 'Password is required',
                minLength: { value: 6, message: 'Password must be at least 6 characters' },
                validate: {
                  upper: (v) => /[A-Z]/.test(v) || 'Add at least one uppercase letter',
                  lower: (v) => /[a-z]/.test(v) || 'Add at least one lowercase letter',
                },
              })} />
            <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? 'Hide password' : 'Show password'}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {error(errors.password)}
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Create account
        </Button>
      </form>

      <div className="my-5 flex items-center gap-3 text-xs text-muted-foreground">
        <span className="h-px flex-1 bg-border" /> OR <span className="h-px flex-1 bg-border" />
      </div>

      <div className="flex justify-center">
        <GoogleLogin
          text="signup_with"
          onSuccess={async ({ credential }) => {
            try {
              const u = await googleLogin(credential, role);
              toast.success(`Welcome, ${u.name.split(' ')[0]}!`);
            } catch (err) {
              toast.error(getErrorMessage(err, 'Google sign-up failed'));
            }
          }}
          onError={() => toast.error('Google sign-up was cancelled or failed')}
        />
      </div>
      <p className="mt-2 text-center text-xs text-muted-foreground">Google sign-up uses the account type selected above.</p>
    </AuthCard>
  );
}
