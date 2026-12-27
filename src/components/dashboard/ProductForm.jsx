'use client';
import { Controller, useForm } from 'react-hook-form';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import api, { getErrorMessage } from '@/lib/api';
import ImageUpload from '@/components/dashboard/ImageUpload';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';

const selectClass =
  'flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50';

export default function ProductForm({ product, submitLabel = 'Save', onSuccess }) {
  const qc = useQueryClient();

  const { data: categories = [], isLoading: loadingCategories } = useQuery({
    queryKey: ['categories'],
    staleTime: 5 * 60 * 1000,
    queryFn: async () => {
      const { data } = await api.get('/categories');
      return Array.isArray(data) ? data : data.categories ?? [];
    },
  });

  const {
    register,
    handleSubmit,
    control,
    getValues,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: product?.name ?? '',
      description: product?.description ?? '',
      image: product?.image ?? '',
      category: product?.category?._id ?? product?.category ?? '',
      price: product?.price ?? '',
      discountPrice: product?.discountPrice || '',
      unit: product?.unit ?? '',
      stock: product?.stock ?? 0,
      lowStockAt: product?.lowStockAt ?? 10,
      isActive: product?.isActive ?? true,
    },
  });

  const mutation = useMutation({
    mutationFn: (values) =>
      product ? api.patch(`/manager/products/${product._id}`, values) : api.post('/manager/products', values),
    onSuccess: () => {
      qc.invalidateQueries();
      toast.success(product ? 'Product updated' : 'Product added');
      onSuccess?.();
    },
    onError: (err) => toast.error(getErrorMessage(err, 'Could not save the product')),
  });

  const submit = (v) =>
    mutation.mutate({
      name: v.name.trim(),
      description: v.description?.trim() ?? '',
      image: v.image,
      category: v.category,
      price: Number(v.price),
      discountPrice: v.discountPrice === '' ? 0 : Number(v.discountPrice),
      unit: v.unit.trim(),
      stock: Number(v.stock) || 0,
      lowStockAt: Number(v.lowStockAt) || 0,
      isActive: !!v.isActive,
    });

  return (
    <form onSubmit={handleSubmit(submit)} className="space-y-4" noValidate>
      <div className="space-y-1.5">
        <Label>Product image</Label>
        <Controller
          name="image"
          control={control}
          rules={{ required: 'Product image is required' }}
          render={({ field }) => <ImageUpload value={field.value} onChange={field.onChange} previewClass="h-32 w-32" />}
        />
        {errors.image && <p className="text-xs text-destructive">{errors.image.message}</p>}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="p-name">Product name</Label>
        <Input id="p-name" placeholder="e.g. Fresh Tomatoes" aria-invalid={!!errors.name}
          {...register('name', { required: 'Product name is required', minLength: { value: 2, message: 'At least 2 characters' }, maxLength: { value: 80, message: 'Maximum 80 characters' } })} />
        {errors.name && <p className="text-xs text-destructive">{errors.name.message}</p>}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="p-category">Category</Label>
          <select id="p-category" className={selectClass} disabled={loadingCategories} {...register('category', { required: 'Choose a category' })}>
            <option value="">{loadingCategories ? 'Loading...' : 'Select a category'}</option>
            {categories.map((c) => (
              <option key={c._id} value={c._id}>{c.name}</option>
            ))}
          </select>
          {errors.category && <p className="text-xs text-destructive">{errors.category.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="p-unit">Unit</Label>
          <Input id="p-unit" placeholder="e.g. 1 kg, 500 g, 1 dozen" aria-invalid={!!errors.unit}
            {...register('unit', { required: 'Unit is required', maxLength: { value: 30, message: 'Too long' } })} />
          {errors.unit && <p className="text-xs text-destructive">{errors.unit.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="p-price">Price (Tk)</Label>
          <Input id="p-price" type="number" step="any" min="1" placeholder="120" aria-invalid={!!errors.price}
            {...register('price', { required: 'Price is required', min: { value: 1, message: 'Price must be at least 1' } })} />
          {errors.price && <p className="text-xs text-destructive">{errors.price.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="p-discount">Discount price (Tk, optional)</Label>
          <Input id="p-discount" type="number" step="any" min="0" placeholder="99" aria-invalid={!!errors.discountPrice}
            {...register('discountPrice', {
              min: { value: 0, message: 'Cannot be negative' },
              validate: (val) => {
                if (val === '' || Number(val) === 0) return true;
                return Number(val) < Number(getValues('price')) || 'Must be lower than the regular price';
              },
            })} />
          {errors.discountPrice && <p className="text-xs text-destructive">{errors.discountPrice.message}</p>}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <Label htmlFor="p-stock">Stock</Label>
          <Input id="p-stock" type="number" min="0" aria-invalid={!!errors.stock}
            {...register('stock', { required: 'Stock is required', min: { value: 0, message: 'Cannot be negative' } })} />
          {errors.stock && <p className="text-xs text-destructive">{errors.stock.message}</p>}
        </div>

        <div className="space-y-1.5">
          <Label htmlFor="p-low">Low stock alert at</Label>
          <Input id="p-low" type="number" min="0" {...register('lowStockAt', { min: { value: 0, message: 'Cannot be negative' } })} />
          {errors.lowStockAt && <p className="text-xs text-destructive">{errors.lowStockAt.message}</p>}
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="p-desc">Description</Label>
        <Textarea id="p-desc" rows={3} placeholder="Freshness, origin, how it is packed..."
          {...register('description', { maxLength: { value: 1000, message: 'Maximum 1000 characters' } })} />
        {errors.description && <p className="text-xs text-destructive">{errors.description.message}</p>}
      </div>

      <label className="flex items-center gap-2 text-sm">
        <input type="checkbox" className="h-4 w-4 accent-[var(--primary)]" {...register('isActive')} />
        Visible in the shop
      </label>

      <Button type="submit" disabled={mutation.isPending}>
        {mutation.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />} {submitLabel}
      </Button>
    </form>
  );
}
