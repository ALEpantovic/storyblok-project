import { NextResponse } from 'next/server';

const SPACE_ID = process.env.STORYBLOK_SPACE_ID;
const MANAGEMENT_TOKEN = process.env.STORYBLOK_MANAGEMENT_TOKEN;

export async function POST(request) {
  if (!SPACE_ID || !MANAGEMENT_TOKEN) {
    return NextResponse.json({ error: 'Missing env data' }, { status: 500 });
  }

  const { filename, content_type } = await request.json();

  if (!filename || !content_type) {
    return NextResponse.json({ error: 'Missing fields' }, { status: 400 });
  }

  try {
    const storyblokFormData = new FormData();
    storyblokFormData.append('filename', filename);
    storyblokFormData.append('content_type', content_type);

    const response = await fetch(`https://mapi.storyblok.com/v1/spaces/${SPACE_ID}/assets`, {
      method: 'POST',
      headers: { 'Authorization': MANAGEMENT_TOKEN },
      body: storyblokFormData,
    });

    if (!response.ok) {
      throw new Error(`Storyblok error: ${response.status}`);
    }

    const data = await response.json();

    return NextResponse.json({
      post_url: data.post_url,
      fields: data.fields,
      public_url: data.public_url,
      id: data.id,
    });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}