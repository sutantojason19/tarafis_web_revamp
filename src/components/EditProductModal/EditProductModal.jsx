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
const field = 'block w-full min-w-0 rounded-lg border p-3 text-base';

export default function EditProductModal({ product, onClose, onSaved }) {
  const [name, setName] = useState(product.name ?? '');
  const [description, setDescription] = useState(product.description ?? '');
  const [category, setCategory] = useState(product.product_category ?? '');
  const [type, setType] = useState(product.product_type ?? '');
  const [features, setFeatures] = useState((product.features ?? []).map(f => f.text));
  const [specs, setSpecs] = useState((product.specs ?? []).map(s => `${s.key}: ${s.value}`));
  const [imageFile, setImageFile] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submit(event) {
    event.preventDefault();
    if (busy) return;
    setBusy(true); setError('');
    try {
      if (!name.trim()) throw new Error('Product name is required');
      const formattedSpecs = specs.map(s => {
        if (s && typeof s === 'object') return { key: String(s.key ?? '').trim(), value: String(s.value ?? '').trim() };
        const i = String(s).indexOf(':');
        return i < 0 ? null : { key: s.slice(0,i).trim(), value: s.slice(i+1).trim() };
      });
      if (formattedSpecs.some(s => !s?.key || !s?.value)) throw new Error('Specifications must use Key: Value format');
      const imageKey = imageFile ? await uploadProductImage(imageFile) : product.image_key ?? null;
      const response = await fetch(`/api/products/${product.id}`, {
        method: 'PUT', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), slug: product.slug, description: description.trim() || null,
          productType: type || null, productCategory: category.trim() || null, imageKey,
          features: features.filter(f => typeof f === 'string' && f.trim()).map(f => f.trim()), specs: formattedSpecs,
          video_url: product.video_url ?? null }),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || data.message || `Update failed (${response.status})`);
      onSaved();
    } catch (err) { setError(err.message); }
    finally { setBusy(false); }
  }
  return (
    <Modal isOpen={true} onClose={() => { if (!busy) onClose(); }}>
      <h2 className="text-xl font-bold">Edit Product</h2>
      <form onSubmit={submit} className="mt-4 max-h-[65dvh] space-y-4 overflow-y-auto p-1">
        <fieldset disabled={busy} className="min-w-0 space-y-4">
          <label className="block">Product Name<input className={field} required maxLength={255} value={name} onChange={e => setName(e.target.value)} /></label>
          <label className="block">Replace Image<input className={field} type="file" accept="image/jpeg,image/png,image/webp" onChange={e => setImageFile(e.target.files?.[0] ?? null)} /></label>
          <p className="text-xs text-gray-500">Leave empty to keep the current image.</p>
          <label className="block">Product Category<input className={field} value={category} onChange={e => setCategory(e.target.value)} /></label>
          <label className="block">Description<textarea className={field} rows={4} value={description} onChange={e => setDescription(e.target.value)} /></label>
          <BulletInput label="Key Features" value={features} onChange={setFeatures} />
          <BulletInput label="Technical Specifications" value={specs} onChange={setSpecs} />
          <p className="text-xs text-gray-500">Enter specifications as Key: Value.</p>
          <Dropdown label="Product Type" items={PRODUCT_TYPES} value={type} onChange={setType} placeholder="Choose type" />
        </fieldset>
        {error && <p role="alert" className="break-words text-sm text-red-600">{error}</p>}
        <div className="grid grid-cols-2 gap-3">
          <button type="button" disabled={busy} onClick={onClose} className="rounded-lg border p-3">Cancel</button>
          <button type="submit" disabled={busy} className="rounded-lg bg-[#2867AD] p-3 text-white disabled:opacity-50">{busy ? 'Saving...' : 'Save Changes'}</button>
        </div>
      </form>
    </Modal>
  );
}