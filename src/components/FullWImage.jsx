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
  const dimensions = {
  width: imageUrl.split('/')[5].split('x')[0],
  height: imageUrl.split('/')[5].split('x')[1]
  }
  const altText = blok.alt ?? blok.Alt ?? (rawAsset && rawAsset.alt) ?? 'Image';
  return (
    <div {...storyblokEditable(blok)}>
      <div>
          <Image
            src={imageUrl}
            alt={altText}
            width={dimensions.width}
            height={dimensions.height}
          />
      </div>
    </div>
  );
}