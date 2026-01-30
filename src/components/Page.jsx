import {
  storyblokEditable,
  StoryblokServerComponent,
} from '@storyblok/react/rsc';
import { richTextResolver } from "@storyblok/richtext";

export default function Page({ blok }) {
  const { render } = richTextResolver();
  const richTextHtml = blok.Polje ? render(blok.Polje) : (blok.polje ? render(blok.polje) : null);

  return (
    <main {...storyblokEditable(blok)} className="p-6">
      {richTextHtml && (
        <div className="mb-10 p-4 border-b">
          <div 
            className="prose prose-xl"
            dangerouslySetInnerHTML={{ __html: richTextHtml }} 
          />
        </div>
      )}
      {blok.body?.map((nestedBlok) => (
        <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
      ))}
    </main>
  );
}