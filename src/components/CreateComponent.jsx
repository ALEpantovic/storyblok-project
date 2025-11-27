"use client";

import { useState } from 'react';

export default function CreateComponent() {
  const [name, setName] = useState('componentName');
  const [displayName, setDisplayName] = useState('Component name');
  const [schemaText, setSchemaText] = useState(JSON.stringify({ title: { type: 'text' } }, null, 2));
  const [status, setStatus] = useState('');

  const handleCreate = async () => {
    setStatus('Working');
    let schema;
    try {
      schema = JSON.parse(schemaText);
    } catch (e) {
      setStatus('Invalid JSON in schema');
      return;
    }

    try {
      const res = await fetch('/api/create-component', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, display_name: displayName, schema, is_root: true, is_nestable: false }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Request failed');
      setStatus(`Created id: ${data.component.id || data.component._uid || 'ok'}`);
    } catch (err) {
      setStatus(`Error: ${err.message}`);
    }
  };
  return (
    <div className="p-6 mb-8">
      <h3 className="text-lg font-medium mb-4">Create Component</h3>
      <div className="space-y-3">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input 
            value={name} 
            onChange={e => setName(e.target.value)} 
            placeholder="technical name" 
            className="w-full px-3 py-1 border border-gray-300 rounded"
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Display name</label>
          <input 
            value={displayName} 
            onChange={e => setDisplayName(e.target.value)} 
            placeholder="display name" 
            className="w-full px-3 py-1 border border-gray-300 rounded"
          />
        </div>
        <div>
          <label className="block text-sm mb-1">Schema JSON</label>
          <textarea 
            value={schemaText} 
            onChange={e => setSchemaText(e.target.value)} 
            rows={5}
            className="w-full px-3 py-1 border border-gray-300 rounded font-mono text-sm"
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
