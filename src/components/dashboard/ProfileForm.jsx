'use client';
import { Controller, useForm } from 'react-hook-form';
import { useMutation } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import { useAuth } from '@/context/AuthContext';
import ImageUpload from '@/components/dashboard/ImageUpload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const PHONE = /^(?:\+?88)?01[3-9]\d{8}$/;
const STRONG = /^(?=.*[a-z])(?=.*[A-Z]).{6,}$/;
const Err = ({ e }) => (e ? <p className="text-xs text-destructive">{e.message}</p> : null);

function DetailsForm() {
  const { user, setUser } = useAuth();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: user?.name || '',
      phone: typeof user?.phone === 'string' ? user.phone : '',
      address: typeof user?.address === 'string' ? user.address : '',
      photoURL: user?.photoURL || '',
    },
  });

  const mutation = useMutation({
    mutationFn: async (v) => {
      await api.patch('/account/profile', v);
      const { data } = await api.get('/auth/me'); // reload the user exactly as the server shapes it
      return data.user;
    },
    onSuccess: (u) => {
      if (u) setUser(u);
      toast.success('Profile updated');
    },
    onError: (err) => toast.error(getErrorMessage(err, 'Could not update your profile')),
  });

  return (
    <form onSubmit={handleSubmit((v) => mutation.mutate(v))} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <Label>Profile photo</Label>
        <Controller name="photoURL" control={control} render={({ field }) => <ImageUpload value={field.value} onChange={field.onChange} previewClass="h-24 w-24 rounded-full" />} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="pf-name">Full name</Label>
          <Input id="pf-name" aria-invalid={!!errors.name} {...register('name', { required: 'Name is required', minLength: { value: 2, message: 'At least 2 characters' } })} />
          <Err e={errors.name} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="pf-email">Email</Label>
          <Input id="pf-email" value={user?.email || ''} readOnly disabled />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="pf-phone">Mobile number</Label>
          <Input id="pf-phone" type="tel" placeholder="01XXXXXXXXX" aria-invalid={!!errors.phone}
            {...register('phone', { validate: (v) => !v || PHONE.test(v.replace(/[\s-]/g, '')) || 'Enter a valid Bangladeshi mobile number' })} />
          <Err e={errors.phone} />
        </div>
        <div className="space-y-1.5 sm:col-span-2">
          <Label htmlFor="pf-address">Address</Label>
          <Textarea id="pf-address" rows={2} {...register('address', { maxLength: { value: 200, message: 'Maximum 200 characters' } })} />
          <Err e={errors.address} />
        </div>
      </div>

      <Button type="submit" disabled={mutation.isPending}>{mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Save changes</Button>
    </form>
  );
}

function PasswordForm() {
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({ defaultValues: { currentPassword: '', newPassword: '', confirm: '' } });

  const mutation = useMutation({
    mutationFn: (v) => api.patch('/account/password', { currentPassword: v.currentPassword, newPassword: v.newPassword }),
    onSuccess: () => {
      toast.success('Password changed');
      reset();
    },
    onError: (err) => toast.error(getErrorMessage(err, 'Could not change the password')),
  });

  return (
    <form onSubmit={handleSubmit((v) => mutation.mutate(v))} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <Label htmlFor="pw-current">Current password</Label>
        <Input id="pw-current" type="password" autoComplete="current-password" aria-invalid={!!errors.currentPassword}
          {...register('currentPassword', { required: 'Enter your current password' })} />
        <Err e={errors.currentPassword} />
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="pw-new">New password</Label>
          <Input id="pw-new" type="password" autoComplete="new-password" aria-invalid={!!errors.newPassword}
            {...register('newPassword', { required: 'Enter a new password', validate: (v) => STRONG.test(v) || 'Min 6 characters with upper and lower case letters' })} />
          <Err e={errors.newPassword} />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor="pw-confirm">Confirm new password</Label>
          <Input id="pw-confirm" type="password" autoComplete="new-password" aria-invalid={!!errors.confirm}
            {...register('confirm', { required: 'Confirm your new password', validate: (v) => v === watch('newPassword') || 'Passwords do not match' })} />
          <Err e={errors.confirm} />
        </div>
      </div>
      <Button type="submit" variant="outline" disabled={mutation.isPending}>{mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} Change password</Button>
    </form>
  );
}

export default function ProfileForm() {
  const { user } = useAuth();
  if (!user) return null;
  return (
    <div className="max-w-3xl space-y-6">
      <section className="rounded-2xl border bg-card p-6">
        <h2 className="mb-4 text-xl font-semibold">Your details</h2>
        <DetailsForm key={user.email} />
      </section>
      <section className="rounded-2xl border bg-card p-6">
        <h2 className="mb-1 text-xl font-semibold">Password</h2>
        <p className="mb-4 text-sm text-muted-foreground">Accounts that sign in with Google do not have a password to change.</p>
        <PasswordForm />
      </section>
    </div>
  );
}
