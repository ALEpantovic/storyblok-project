import { StoryblokServerComponent } from '@storyblok/react/rsc'

export default function Grid({ blok }){
  return (
    <div className="grid">
      {blok.columns?.map((nestedBlok) => (
        <div key={nestedBlok._uid} className="column mb-5 text-xl font-semibold text-gray-800">
          <StoryblokServerComponent blok={nestedBlok} key={nestedBlok._uid} />
        </div>
      ))}
    </div>
  );
};