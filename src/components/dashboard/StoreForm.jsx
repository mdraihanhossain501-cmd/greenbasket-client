'use client';
import { Controller, useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import ImageUpload from '@/components/dashboard/ImageUpload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

export default function StoreForm({ store, submitLabel }) {
  const qc = useQueryClient();
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: store?.name ?? '',
      description: store?.description ?? '',
      address: store?.address ?? '',
      logo: store?.logo ?? '',
    },
  });

  const mutation = useMutation({
    mutationFn: (values) => (store ? api.patch('/manager/store', values) : api.post('/manager/store', values)),
    onSuccess: ({ data }) => {
      qc.setQueryData(['my-store'], data.store);
      qc.invalidateQueries({ queryKey: ['stores'] });
      toast.success(store ? 'Store updated' : 'Your store is ready!');
    },
    onError: (err) => toast.error(getErrorMessage(err, 'Could not save the store')),
  });

  return (
    <form onSubmit={handleSubmit((v) => mutation.mutate(v))} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <Label>Store logo</Label>
        <Controller name="logo" control={control} render={({ field }) => <ImageUpload value={field.value} onChange={field.onChange} previewClass="h-24 w-24" />} />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="store-name">Store name</Label>
        <Input id="store-name" placeholder="e.g. Fresh Valley Grocers" aria-invalid={!!errors.name}
          {...register('name', { required: 'Store name is required', minLength: { value: 2, message: 'At least 2 characters' } })} />
        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="store-address">Address</Label>
        <Input id="store-address" placeholder="Area, city" {...register('address', { maxLength: { value: 160, message: 'Too long' } })} />
        {errors.address && <p className="text-xs text-destructive">{errors.address.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="store-description">Description</Label>
        <Textarea id="store-description" rows={3} placeholder="Tell customers what your store sells" {...register('description', { maxLength: { value: 300, message: 'Maximum 300 characters' } })} />
        {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
      </div>

      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} {submitLabel}
      </Button>
    </form>
  );
}
