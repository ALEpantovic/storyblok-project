"use client";

import { useState } from "react";

export default function CreateStory() {
  const [name, setName] = useState("New Custom Story");
  const [slug, setSlug] = useState("new-custom-story");
  const [componentType, setComponentType] = useState("my_componentacotest2");
  const [status, setStatus] = useState("");

  const handleCreate = async () => {
    setStatus("Creating...");

    try {
      const res = await fetch("/api/create-story", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, slug, componentType, publish: true }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Request failed");
      setStatus(
        `Created story id: ${
          data.story.id || data.story.uuid || "ok"
        } - Component Type: ${data.story.content.component}`
      );
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    }
  };

  return (
    <div className="p-6 mb-8">
      <h3 className="text-lg font-medium mb-4">Create Story</h3>
      
      <div className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Story Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="story name"
            className="w-full px-3 py-1 border border-gray-300 rounded"
          />
        </div>
        
        <div>
          <label className="block text-sm mb-1">Slug</label>
          <input
            value={slug}
            onChange={(e) => setSlug(e.target.value)}
            placeholder="slug"
            className="w-full px-3 py-1 border border-gray-300 rounded"
          />
        </div>
        
        <div>
          <label className="block text-sm mb-1">Content Type</label>
          <input
            value={componentType}
            onChange={(e) => setComponentType(e.target.value)}
            placeholder="component name"
            className="w-full px-3 py-1 border border-gray-300 rounded"
          />
        </div>
        
        <button 
          onClick={handleCreate}
          className="px-4 py-1 bg-gray-700 text-white rounded text-sm"
        >
          Create
        </button>
      </div>
      
      {status && <p className="text-sm mt-3">{status}</p>}
    </div>
  );
}
