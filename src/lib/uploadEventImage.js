export async function uploadEventImage(file) {
  if (!file) {
    throw new Error('No image selected');
  }

  const allowedTypes = [
    'image/jpeg',
    'image/png',
    'image/webp',
  ];

  if (!allowedTypes.includes(file.type)) {
    throw new Error('Unsupported image format');
  }

  // 1. Request a presigned upload URL
  const response = await fetch('/api/images/presign', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type,
      folder: 'events',
    }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.error || 'Failed to generate upload URL'
    );
  }

  const { uploadUrl, imageKey } = data;

  if (!uploadUrl || !imageKey) {
    throw new Error('Invalid presign response');
  }

  // 2. Upload image directly to AWS S3
  const uploadResponse = await fetch(uploadUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': file.type,
    },
    body: file,
  });

  if (!uploadResponse.ok) {
    throw new Error('Failed to upload event image');
  }

  // 3. Return S3 object key
  return imageKey;
}