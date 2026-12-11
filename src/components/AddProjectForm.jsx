import { useState } from 'react'
import ArrowIcon from './ArrowIcon.jsx'

export default function AddProjectForm({ onAddProject, onCancel }) {
  const [values, setValues] = useState({
    title: '',
    category: 'Digital design',
    description: '',
    image: '',
    link: '',
  })

  function updateField(event) {
    setValues((current) => ({
      ...current,
      [event.target.name]: event.target.value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onAddProject({
      ...values,
      id: Date.now(),
      title: values.title.trim(),
      description: values.description.trim(),
      image: values.image.trim(),
      link: values.link.trim(),
      year: String(new Date().getFullYear()),
      tags: ['New project'],
    })
  }

  return (
    <form
      className="add-project-form"
      onSubmit={handleSubmit}
      id="add-project-form"
      aria-labelledby="add-project-heading"
    >
      <div className="form-heading">
        <div>
          <p className="eyebrow">Contribute to the index</p>
          <h3 id="add-project-heading">New project</h3>
        </div>
        <button
          className="form-close"
          type="button"
          onClick={onCancel}
          aria-label="Close add project form"
        >
          ×
        </button>
      </div>
      <div className="form-fields">
        <label>
          Project name
          <input
            id="project-title"
            name="title"
            value={values.title}
            onChange={updateField}
            placeholder="e.g. Studio North"
            required
            maxLength="60"
          />
        </label>
        <label>
          Discipline
          <select name="category" value={values.category} onChange={updateField}>
            <option>Digital design</option>
            <option>Product design</option>
            <option>Brand &amp; web</option>
            <option>Development</option>
            <option>Other</option>
          </select>
        </label>
        <label className="form-full">
          Project notes
          <textarea
            name="description"
            value={values.description}
            onChange={updateField}
            placeholder="A short introduction to the work."
            rows="3"
            required
            maxLength="220"
          />
        </label>
        <label className="form-full">
          Image URL <span className="optional-label">Optional</span>
          <input
            name="image"
            type="url"
            value={values.image}
            onChange={updateField}
            placeholder="https://"
          />
        </label>
        <label className="form-full">
          Project URL <span className="optional-label">Optional</span>
          <input
            name="link"
            type="url"
            value={values.link}
            onChange={updateField}
            placeholder="https://"
          />
        </label>
      </div>
      <div className="form-actions">
        <button className="button button-quiet" type="button" onClick={onCancel}>
          Cancel
        </button>
        <button className="button button-dark" type="submit">
          Add to index <ArrowIcon />
        </button>
      </div>
    </form>
  )
}
