"use client";

import React, { use, useState } from 'react';

export default function AssetUploader() {
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState('');
  const [assetId,setAssetId]=useState('');
  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleUpload = async () => {
    if (!file) return;

    try {
      const setupResponse = await fetch('/api/upload-asset', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          filename: file.name,
          content_type: file.type,
        }),
      });

      if (!setupResponse.ok) throw new Error('Upload request failed');
      
      const { post_url, fields, public_url, id } = await setupResponse.json();
      
      const s3FormData = new FormData();
      Object.entries(fields).forEach(([key, value]) => {
        s3FormData.append(key, value);
      });
      s3FormData.append('file', file);

      const s3Response = await fetch(post_url, {
        method: 'POST',
        body: s3FormData,
      });

      if (s3Response.ok) {
        setStatus(`Uploaded: ${public_url}`);
        setFile(null);
      } else {
        throw new Error('S3 upload failed');
      }
    } catch (error) {
      setStatus(`Error: ${error.message}`);
    }
  };

  return (
    <div className="p-6 mb-8">
      <h3 className="text-lg font-medium mb-4">Upload Asset</h3>
      
      <div className="space-y-3">
        <input 
          type="file" 
          onChange={handleFileChange}
          className="text-sm"
        />
          <label className="block text-sm mb-1">Asset id</label>
          <input 
            value={displayName} 
            onChange={e => setDisplayName(e.target.value)} 
            placeholder="display name" 
            className="w-full px-3 py-1 border border-gray-300 rounded"
          />
        <button 
          onClick={handleUpload} 
          disabled={!file}
          className={`px-4 py-1 rounded text-sm ${
            file 
              ? 'bg-gray-700 text-white' 
              : 'bg-gray-300 text-gray-500 cursor-not-allowed'
          }`}
        >
          Upload
        </button>
      </div>
      
      {status && <p className="text-sm mt-3">{status}</p>}
    </div>
  );
}