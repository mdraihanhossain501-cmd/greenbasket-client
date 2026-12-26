import api, { getErrorMessage } from '@/lib/api';

export const MAX_IMAGE_MB = 3;

export async function uploadImage(file) {
  if (!file.type.startsWith('image/')) throw new Error('Please choose an image file');
  if (file.size > MAX_IMAGE_MB * 1024 * 1024) throw new Error(`Image must be smaller than ${MAX_IMAGE_MB}MB`);

  const form = new FormData();
  form.append('image', file);
  try {
    const { data } = await api.post('/upload', form, { timeout: 40000 });
    return data.url;
  } catch (err) {
    throw new Error(getErrorMessage(err, 'Image upload failed'));
  }
}
