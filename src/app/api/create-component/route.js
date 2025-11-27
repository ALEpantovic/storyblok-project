import { NextResponse } from "next/server";

const SPACE_ID = process.env.STORYBLOK_SPACE_ID;
const MANAGEMENT_TOKEN = process.env.STORYBLOK_MANAGEMENT_TOKEN;

export async function POST(request) {
  if (!SPACE_ID || !MANAGEMENT_TOKEN) {
    return NextResponse.json({ error: "Missing env data" }, { status: 500 });
  }

  const { name, display_name, schema, is_root = true, is_nestable = false } = await request.json();

  if (!name) {
    return NextResponse.json({ error: 'Missing component `name`' }, { status: 400 });
  }

  if (!schema || typeof schema !== 'object') {
    return NextResponse.json({ error: 'Missing or invalid `schema` (should be an object)' }, { status: 400 });
  }

  const payload = {
    component: {
      name,
      display_name: display_name || name,
      schema,
      is_root: Boolean(is_root),
      is_nestable: Boolean(is_nestable),
    },
  };

  try {
    const res = await fetch(`https://mapi.storyblok.com/v1/spaces/${SPACE_ID}/components`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: MANAGEMENT_TOKEN,
      },
      body: JSON.stringify(payload),
    });

    if (!res.ok) {
      const err = await res.json().catch(() => ({ error: res.statusText }));
      const detail = err.error || JSON.stringify(err);
      throw new Error(`Storyblok error: ${res.status} - ${detail}`);
    }

    const data = await res.json();
    return NextResponse.json({ component: data.component });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
