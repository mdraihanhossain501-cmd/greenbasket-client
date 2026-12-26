'use client';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

const STRONG = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;

export default function ResetPasswordForm() {
  const router = useRouter();
  const token = useSearchParams().get('token') || '';
  const { register, handleSubmit, watch, formState: { errors } } = useForm({ defaultValues: { password: '', confirm: '' } });

  const mutation = useMutation({
    mutationFn: (v) => api.post('/password/reset', { token, password: v.password }).then((r) => r.data),
    onSuccess: (d) => {
      toast.success(d.message);
      router.push('/login');
    },
    onError: (err) => toast.error(getErrorMessage(err, 'Could not reset the password')),
  });

  return (
    <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-gradient-to-b from-primary/10 to-background px-4 py-10">
      <div className="w-full max-w-md rounded-2xl border bg-card p-8 shadow-sm">
        {!token ? (
          <div className="text-center">
            <h1 className="text-2xl font-bold">Invalid reset link</h1>
            <p className="mt-2 text-sm text-muted-foreground">This link is missing its token. Please request a new one.</p>
            <Button asChild className="mt-6"><Link href="/forgot-password">Request a new link</Link></Button>
          </div>
        ) : (
          <>
            <h1 className="text-center text-2xl font-bold">Set a new password</h1>
            <p className="mb-6 mt-1 text-center text-sm text-muted-foreground">Choose a strong password you have not used before.</p>
            <form onSubmit={handleSubmit((v) => mutation.mutate(v))} className="space-y-4" noValidate>
              <div className="space-y-1.5">
                <Label htmlFor="rp-pass">New password</Label>
                <Input id="rp-pass" type="password" autoComplete="new-password" aria-invalid={!!errors.password}
                  {...register('password', { required: 'Enter a new password', validate: (v) => STRONG.test(v) || 'Min 6 characters with upper and lower case letters' })} />
                {errors.password && <p className="text-xs text-destructive">{errors.password.message}</p>}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="rp-confirm">Confirm password</Label>
                <Input id="rp-confirm" type="password" autoComplete="new-password" aria-invalid={!!errors.confirm}
                  {...register('confirm', { required: 'Confirm your password', validate: (v) => v === watch('password') || 'Passwords do not match' })} />
                {errors.confirm && <p className="text-xs text-destructive">{errors.confirm.message}</p>}
              </div>
              <Button type="submit" className="w-full" disabled={mutation.isPending}>{mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Update password</Button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
