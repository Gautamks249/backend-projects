import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

function MyImages() {
  const [images, setImages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let isCurrent = true

    async function fetchImages() {
      try {
        const response = await fetch('/my-images')
        if (!response.ok) {
          throw new Error('Could not load your images. Please try again.')
        }

        const data = await response.json()
        if (isCurrent) setImages(Array.isArray(data.post) ? data.post : [])
      } catch (fetchError) {
        if (isCurrent) setError(fetchError.message)
      } finally {
        if (isCurrent) setLoading(false)
      }
    }

    fetchImages()
    return () => {
      isCurrent = false
    }
  }, [])

  return (
    <section className="gallery-page">
      <div className="section-heading">
        <div>
          <h1>My images<span className="heading-period">.</span></h1>
        </div>
        {!loading && !error && (
          <span className="image-count">
            {images.length} {images.length === 1 ? 'image' : 'images'}
          </span>
        )}
      </div>

      {loading ? (
        <div className="status-card" role="status">Gathering your images...</div>
      ) : error ? (
        <div className="status-card error-card" role="alert">{error}</div>
      ) : images.length === 0 ? (
        <div className="empty-state">
          <span className="empty-icon" aria-hidden="true">✳</span>
          <h2>Nothing here just yet</h2>
          <p>Your uploaded images will find a home here.</p>
          <Link className="button button-dark" to="/upload">Upload your first image</Link>
        </div>
      ) : (
        <div className="image-grid">
          {images.map((image) => (
            <article className="image-card" key={image._id}>
              <img src={image.image} alt={image.caption || 'Uploaded image'} loading="lazy" />
              {image.caption && <p className="image-caption">{image.caption}</p>}
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default MyImages
