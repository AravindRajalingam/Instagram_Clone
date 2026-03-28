import React, { useState } from 'react';

function PostUploadPage() {
  const [file, setFile] = useState(null);
  const [caption, setCaption] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [mediaType, setMediaType] = useState('');
  const [uploading, setUploading] = useState(false);
  const user_id = sessionStorage.getItem('id');

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    const type = selected.type.startsWith('video') ? 'video' : 'image';
    setFile(selected);
    setPreviewUrl(URL.createObjectURL(selected));
    setMediaType(type);
  };

  const handleUpload = async () => {
    if (!file || !caption || !user_id) return alert('All fields required.');

    const formData = new FormData();
    formData.append('file', file);
    formData.append('user_id', user_id);
    formData.append('caption', caption);
    formData.append('media_type', mediaType);

    setUploading(true);
    try {
      const res = await fetch('http://localhost:5000/api/posts/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        alert('Post uploaded!');
        setFile(null);
        setCaption('');
        setPreviewUrl('');
        setMediaType('');
      } else {
        alert(data.error || 'Upload failed');
      }
    } catch (err) {
      console.error(err);
      alert('Server error');
    }
    setUploading(false);
  };

  return (
    <div className="container d-flex flex-column align-items-center py-4" style={{ maxWidth: 500 }}>
      <h3 className="mb-4">Create New Post</h3>

      <div className="w-100 mb-3">
        <input
          type="file"
          accept="image/*,video/*"
          className="form-control"
          onChange={handleFileChange}
        />
      </div>

      {previewUrl && (
        <div className="w-100 mb-3">
          {mediaType === 'video' ? (
            <video src={previewUrl} controls className="w-100 rounded" />
          ) : (
            <img src={previewUrl} alt="Preview" className="img-fluid rounded" />
          )}
        </div>
      )}

      <textarea
        className="form-control mb-3"
        rows="3"
        placeholder="Write a caption..."
        value={caption}
        onChange={(e) => setCaption(e.target.value)}
      />

      <button
        className="btn btn-primary w-100"
        onClick={handleUpload}
        disabled={uploading}
      >
        {uploading ? 'Posting...' : 'Post'}
      </button>
    </div>
  );
}

export default PostUploadPage;
