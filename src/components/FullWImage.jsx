import { storyblokEditable } from '@storyblok/react/rsc';
import Image from 'next/image';

export default function FullWidthImage({ blok }) {
  const rawAsset = blok.asset ?? blok.Asset ?? null;

  let imageUrl = null;
  if (typeof rawAsset === 'string') {
    imageUrl = rawAsset;
  } else if (rawAsset && typeof rawAsset === 'object') {
    imageUrl = rawAsset.filename ?? rawAsset.url ?? rawAsset.full_url ?? null;
  }
  const altText = blok.alt ?? blok.Alt ?? (rawAsset && rawAsset.alt) ?? 'Image';
  return (
    <div {...storyblokEditable(blok)} className="max-w-9/12 my-8 mx-auto">
      <div className="relative overflow-hidden rounded-2xl shadow-md">
          <Image
            src={imageUrl}
            alt={altText}
            width={1200}
            height={900}
            className="w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
          />
      </div>
    </div>
  );
}