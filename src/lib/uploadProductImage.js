export async function uploadProductImage(file) {
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('Only JPEG, PNG and WebP images are supported');
  }
  const response = await fetch('/api/images/presign', {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fileName: file.name, contentType: file.type }),
  });
  const data = await response.json();
  if (!response.ok || !data.uploadUrl || !data.imageKey) throw new Error(data.error || 'Unable to prepare image upload');
  const upload = await fetch(data.uploadUrl, {
    method: 'PUT', headers: { 'Content-Type': file.type }, body: file,
  });
  if (!upload.ok) throw new Error('Image upload failed');
  return data.imageKey;
}