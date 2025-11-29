import { apiPlugin, storyblokInit } from '@storyblok/react/rsc';
import Page from "@/components/Page";
import Feature from "@/components/Feature";
import Grid from "@/components/Grid";
import Teaser from "@/components/Teaser";
import FullWidthImage from '@/components/FullWImage.jsx';
import MyComponentAcotest2 from '@/components/MyComponentAcotest2';
import Link from '@/components/Link';
export const getStoryblokApi = storyblokInit({
  accessToken: process.env.NEXT_PUBLIC_STORYBLOK_CONTENT_API_ACCESS_TOKEN,
  use: [apiPlugin],
    components: {
    page: Page,
    feature: Feature,
    grid: Grid,
    teaser: Teaser,
    FullWidthImage: FullWidthImage,
    my_componentacotest2: MyComponentAcotest2,
    Link: Link,
  },
  apiOptions: {
    region: 'eu',
  },
});