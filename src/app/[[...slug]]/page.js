import { StoryblokStory } from '@storyblok/react/rsc';
import { getStoryblokApi } from '@/lib/storyblok';

export default async function Page({ params }) {
  const resolvedparams = await params;
  const slug=resolvedparams.slug||[];
  const availableLanguages = ['en','de'];
  const language = availableLanguages.includes(slug[0]) ? slug[0] : undefined;

  if (language) {
    slug.shift();
  }

  const fullSlug = slug.length>0 ? slug.join('/') : 'home';

  const storyblokApi = getStoryblokApi();
  let { data } = await storyblokApi.get(`cdn/stories/${fullSlug}`, {
    version: 'draft',
    resolve_relations: 'featured-articles.articles',
    language,
  });

  return (
    <div>
      <StoryblokStory story={data.story} />
    </div>
  );
}