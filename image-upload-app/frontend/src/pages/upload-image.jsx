import { useEffect, useRef, useState } from 'react'

function UploadImage() {
  const [file, setFile] = useState(null)
  const [caption, setCaption] = useState('')
  const [previewUrl, setPreviewUrl] = useState('')
  const fileInputRef = useRef(null)
  const [uploading, setUploading] = useState(false)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  useEffect(() => () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl)
  }, [previewUrl])

  function handleFileChange(event) {
    const selectedFile = event.target.files?.[0] ?? null
    setFile(selectedFile)
    setPreviewUrl(selectedFile ? URL.createObjectURL(selectedFile) : '')
    setMessage('')
    setError('')
  }

  async function handleSubmit(event) {
    event.preventDefault()
    if (!file) return

    setUploading(true)
    setMessage('')
    setError('')

    try {
      const formData = new FormData()
      formData.append('image', file)
      formData.append('caption', caption)

      const response = await fetch('/upload-image', {
        method: 'POST',
        body: formData,
      })
      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Upload failed. Please try again.')
      }

      setMessage(data.message || 'Your image is uploaded.')
      setFile(null)
      setPreviewUrl('')
      setCaption('')
      if (fileInputRef.current) fileInputRef.current.value = ''
    } catch (uploadError) {
      setError(uploadError.message || 'Upload failed. Please try again.')
    } finally {
      setUploading(false)
    }
  }

  return (
    <section className="upload-page">
      <div className="upload-intro">
        <h1>Upload an image<span className="heading-period">.</span></h1>
      </div>

      <form className="upload-card" onSubmit={handleSubmit}>
        <input
          ref={fileInputRef}
          className="visually-hidden"
          id="image"
          name="image"
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          required
        />
        <label className={`file-picker${file ? ' has-file' : ''}`} htmlFor="image">
          {previewUrl ? (
            <img className="upload-preview" src={previewUrl} alt="Selected image preview" />
          ) : (
            <>
              <span className="upload-icon" aria-hidden="true">+</span>
              <span className="file-picker-title">Choose an image</span>
              <span className="file-picker-hint">JPG, PNG, GIF or WEBP</span>
            </>
          )}
        </label>
        {file && <p className="selected-file">{file.name}</p>}

        <label className="field-label" htmlFor="caption">Caption <span>(optional)</span></label>
        <input
          className="caption-input"
          id="caption"
          name="caption"
          type="text"
          value={caption}
          onChange={(event) => setCaption(event.target.value)}
          placeholder="Give this moment a few words..."
        />

        {error && <p className="form-message error-message" role="alert">{error}</p>}
        {message && <p className="form-message success-message" role="status">{message}</p>}

        <button className="button button-dark upload-button" type="submit" disabled={!file || uploading}>
          {uploading ? 'Uploading...' : 'Upload image'}
          {!uploading && <span aria-hidden="true">↗</span>}
        </button>
      </form>
    </section>
  )
}

export default UploadImage
