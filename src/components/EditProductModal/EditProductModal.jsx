'use client';

import { useState } from 'react';
import Modal from '@/components/FormModal/Modal';
import Dropdown from '@/components/Dropdown/Dropdown';
import BulletInput from '@/components/BulletInput/BulletInput';
import { uploadProductImage } from '@/lib/uploadProductImage';

const PRODUCT_TYPES = [
  { value: 'consumables', label: 'Consumables' },
  { value: 'equipment', label: 'Equipment' },
  { value: 'license_holding', label: 'License Holding' },
];

const field =
  'block w-full min-w-0 rounded-lg border p-3 text-base';

export default function EditProductModal({
  product,
  onClose,
  onSaved,
}) {
  const [name, setName] = useState(product.name ?? '');
  const [description, setDescription] = useState(
    product.description ?? ''
  );
  const [category, setCategory] = useState(
    product.product_category ?? ''
  );
  const [type, setType] = useState(
    product.product_type ?? ''
  );

  const [features, setFeatures] = useState(
    (product.features ?? []).map(f => f.text)
  );

  const [specs, setSpecs] = useState(
    (product.specs ?? []).map(s => `${s.key}: ${s.value}`)
  );

  const [imageFile, setImageFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  // UPDATED: Initialize with existing video URL
  const [videoUrl, setVideoUrl] = useState(
    product.video_url ?? ''
  );

  async function submit(event) {
    event.preventDefault();

    if (busy) return;

    setBusy(true);
    setError('');

    try {
      // ==========================================
      // 1. Validate product name
      // ==========================================

      if (!name.trim()) {
        throw new Error('Product name is required');
      }

      // ==========================================
      // 2. NEW: Validate video URL
      // ==========================================

      const formattedVideoUrl = videoUrl.trim() || null;

      if (formattedVideoUrl) {
        if (formattedVideoUrl.length > 1000) {
          throw new Error(
            'Video URL must not exceed 1000 characters'
          );
        }

        try {
          const parsedUrl = new URL(formattedVideoUrl);

          if (parsedUrl.protocol !== 'https:') {
            throw new Error('Invalid protocol');
          }

          if (parsedUrl.username || parsedUrl.password) {
            throw new Error('URL credentials are not allowed');
          }
        } catch {
          throw new Error(
            'Please enter a valid HTTPS video URL'
          );
        }
      }

      // ==========================================
      // 3. Format specifications
      // ==========================================

      const formattedSpecs = specs.map(s => {
        if (s && typeof s === 'object') {
          return {
            key: String(s.key ?? '').trim(),
            value: String(s.value ?? '').trim(),
          };
        }

        const i = String(s).indexOf(':');

        return i < 0
          ? null
          : {
              key: s.slice(0, i).trim(),
              value: s.slice(i + 1).trim(),
            };
      });

      if (formattedSpecs.some(s => !s?.key || !s?.value)) {
        throw new Error(
          'Specifications must use Key: Value format'
        );
      }

      // ==========================================
      // 4. Upload replacement image if selected
      // ==========================================

      const imageKey = imageFile
        ? await uploadProductImage(imageFile)
        : product.image_key ?? null;

      // ==========================================
      // 5. Construct payload
      // ==========================================

      const payload = {
        name: name.trim(),
        slug: product.slug,
        description: description.trim() || null,
        productType: type || null,
        productCategory: category.trim() || null,
        imageKey,

        features: features
          .filter(f => typeof f === 'string' && f.trim())
          .map(f => f.trim()),

        specs: formattedSpecs,

        // UPDATED: Send edited video URL
        video_url: formattedVideoUrl,
      };

      // ==========================================
      // 6. Send PUT request
      // ==========================================

      const response = await fetch(
        `/api/products/${product.id}`,
        {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          credentials: 'same-origin',
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.error ||
          data.message ||
          `Update failed (${response.status})`
        );
      }

      onSaved();

    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Modal
      isOpen={true}
      onClose={() => {
        if (!busy) onClose();
      }}
    >
      <h2 className="text-xl font-bold">
        Edit Product
      </h2>

      <form
        onSubmit={submit}
        className="mt-4 max-h-[65dvh] space-y-4 overflow-y-auto p-1"
      >
        <fieldset
          disabled={busy}
          className="min-w-0 space-y-4"
        >

          {/* Product Name */}

          <label className="block">
            Product Name

            <input
              className={field}
              required
              maxLength={255}
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </label>

          {/* Product Image */}

          <label className="block">
            Replace Image

            <input
              className={field}
              type="file"
              accept="image/jpeg,image/png,image/webp"
              onChange={e =>
                setImageFile(e.target.files?.[0] ?? null)
              }
            />
          </label>

          <p className="text-xs text-gray-500">
            Leave empty to keep the current image.
          </p>

          {/* NEW: Product Video URL */}

          <div className="min-w-0">
            <label
              htmlFor="edit-product-video"
              className="mb-2 block font-medium"
            >
              Product Video URL

              <span className="ml-2 text-sm font-normal text-gray-500">
                (Optional)
              </span>
            </label>

            <input
              id="edit-product-video"
              type="url"
              className={field}
              placeholder="https://example.com/video.mp4"
              value={videoUrl}
              maxLength={1000}
              onChange={e => setVideoUrl(e.target.value)}
            />

            <p className="mt-1 text-xs text-gray-500">
              Edit the URL to replace the current video.
              Clear the field to remove the video.
            </p>

            {videoUrl && (
              <button
                type="button"
                onClick={() => setVideoUrl('')}
                className="mt-2 text-sm font-medium text-red-600 hover:text-red-800"
              >
                Remove Video
              </button>
            )}
          </div>

          {/* Product Category */}

          <label className="block">
            Product Category

            <input
              className={field}
              value={category}
              onChange={e => setCategory(e.target.value)}
            />
          </label>

          {/* Product Description */}

          <label className="block">
            Description

            <textarea
              className={field}
              rows={4}
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </label>

          {/* Key Features */}

          <BulletInput
            label="Key Features"
            value={features}
            onChange={setFeatures}
          />

          {/* Technical Specifications */}

          <BulletInput
            label="Technical Specifications"
            value={specs}
            onChange={setSpecs}
          />

          <p className="text-xs text-gray-500">
            Enter specifications as Key: Value.
          </p>

          {/* Product Type */}

          <Dropdown
            label="Product Type"
            items={PRODUCT_TYPES}
            value={type}
            onChange={setType}
            placeholder="Choose type"
          />

        </fieldset>

        {/* Error Message */}

        {error && (
          <p
            role="alert"
            className="break-words text-sm text-red-600"
          >
            {error}
          </p>
        )}

        {/* Action Buttons */}

        <div className="grid grid-cols-2 gap-3">

          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            className="rounded-lg border p-3"
          >
            Cancel
          </button>

          <button
            type="submit"
            disabled={busy}
            className="rounded-lg bg-[#2867AD] p-3 text-white disabled:opacity-50"
          >
            {busy ? 'Saving...' : 'Save Changes'}
          </button>

        </div>
      </form>
    </Modal>
  );
}