import { NextResponse } from 'next/server';

const SPACE_ID = process.env.STORYBLOK_SPACE_ID;
const MANAGEMENT_TOKEN = process.env.STORYBLOK_MANAGEMENT_TOKEN;
const BASE_URL = 'https://mapi.storyblok.com/v1';

export async function POST(request) {
  if (!SPACE_ID || !MANAGEMENT_TOKEN) {
    return NextResponse.json({ error: 'Missing env data' }, { status: 500 });
  }

  const { name, slug, componentType, publish } = await request.json();
  console.log(name,slug,componentType);
  if (!name || !slug || !componentType) {
    return NextResponse.json({ error: 'Missing name, slug, or componentType' }, { status: 400 });
  }

  const storyContent = {
    component: componentType,
    title: name,
  };

  try {
    const response = await fetch(`${BASE_URL}/spaces/${SPACE_ID}/stories`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: MANAGEMENT_TOKEN,
      },
      body: JSON.stringify({
        story: {
          name,
          slug,
          content: storyContent,
        },
        publish: publish,
      }),
    });

    if (!response.ok) {
      const errorData = await response
        .json()
        .catch(() => ({ error: response.statusText }));
      const errorDetail =
        errorData.error ||
        (errorData.slug ? `Slug error: ${errorData.slug.join(', ')}` : response.statusText);
      throw new Error(`Storyblok error: ${response.status} - ${errorDetail}`);
    }

    const data = await response.json();
    return NextResponse.json({ story: data.story });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}