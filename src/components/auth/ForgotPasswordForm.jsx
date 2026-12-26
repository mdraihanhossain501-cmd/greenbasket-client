'use client';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { CheckCircle2, Loader2 } from 'lucide-react';
import api, { getErrorMessage } from '@/lib/api';
import { toast } from 'sonner';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function ForgotPasswordForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: { email: '' } });
  const mutation = useMutation({
    mutationFn: (v) => api.post('/password/forgot', v).then((r) => r.data),
    onError: (err) => toast.error(getErrorMessage(err, 'Could not send the reset link')),
  });

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-b from-primary/10 to-background px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border bg-card p-8 shadow-sm">
        {mutation.isSuccess ? (
          <div className="text-center">
            <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
            <h1 className="mt-4 text-2xl font-bold">Check your inbox</h1>
            <p className="mt-2 text-sm text-muted-foreground">{mutation.data.message} The link is valid for 30 minutes.</p>
            <Button asChild variant="outline" className="mt-6"><Link href="/login">Back to login</Link></Button>
          </div>
        ) : (
          <>
            <h1 className="text-center text-2xl font-bold">Forgot your password?</h1>
            <p className="mb-6 mt-1 text-center text-sm text-muted-foreground">Enter your email and we will send you a link to set a new one.</p>
            <form onSubmit={handleSubmit((v) => mutation.mutate(v))} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <Label htmlFor="fp-email">Email</Label>
                <Input id="fp-email" type="email" autoComplete="email" aria-invalid={!!errors.email}
                  {...register('email', { required: 'Email is required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Enter a valid email' } })} />
                {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={mutation.isPending}>{mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Send reset link</Button>
            </form>
            <p className="mt-5 text-center text-sm"><Link href="/login" className="font-medium text-primary hover:underline">Back to login</Link></p>
          </>
        )}
      </div>
    </div>
  );
}
