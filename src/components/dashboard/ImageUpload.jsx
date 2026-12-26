'use client';
import { useRef, useState } from 'react';
import { ImagePlus, Loader2, X } from 'lucide-react';
import { toast } from 'sonner';
import { uploadImage, MAX_IMAGE_MB } from '@/lib/upload';
import { Button } from '@/components/ui/button';

export default function ImageUpload({ value, onChange, previewClass = 'h-32 w-32' }) {
  const inputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFile = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    setUploading(true);
    try {
      onChange(await uploadImage(file));
      toast.success('Image uploaded');
    } catch (err) {
      toast.error(err.message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="flex items-center gap-4">
      <div className={`relative flex shrink-0 items-center justify-center overflow-hidden rounded-xl border bg-muted ${previewClass}`}>
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="Preview" className="h-full w-full object-cover" />
        ) : (
          <ImagePlus className="h-8 w-8 text-muted-foreground" />
        )}
        {uploading && (
          <span className="absolute inset-0 flex items-center justify-center bg-background/70"><Loader2 className="h-6 w-6 animate-spin text-primary" /></span>
        )}
      </div>
      <div className="space-y-2">
        <input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp,image/gif" className="sr-only" onChange={handleFile} aria-label="Choose image" />
        <div className="flex gap-2">
          <Button type="button" variant="outline" size="sm" disabled={uploading} onClick={() => inputRef.current?.click()}>
            {value ? 'Change image' : 'Upload image'}
          </Button>
          {value && (
            <Button type="button" variant="ghost" size="sm" onClick={() => onChange('')} aria-label="Remove image"><X className="h-4 w-4" /></Button>
          )}
        </div>
        <p className="text-xs text-muted-foreground">JPG, PNG, WEBP or GIF, up to {MAX_IMAGE_MB}MB</p>
      </div>
    </div>
  );
}
