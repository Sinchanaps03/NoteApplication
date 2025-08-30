import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";

const EditNote = () => {
  const { id } = useParams(); // Get the note ID from the URL
  const [title, setTitle] = useState(""); // State for title
  const [content, setContent] = useState(""); // State for content
  const navigate = useNavigate(); // For navigation after editing

  // Fetch the note data when the component is mounted
  useEffect(() => {
    axios.get(`http://localhost:5000/api/notes/${id}`)
      .then((res) => {
        // Update the state with the fetched note data
        setTitle(res.data.title);
        setContent(res.data.content);
      })
      .catch((err) => console.log(err));
  }, [id]);

  // Handle form submission for editing the note
  const handleSubmit = (e) => {
    e.preventDefault();
    // Send updated note data to the backend
    axios.put(`http://localhost:5000/api/notes/${id}`, { title, content })
      .then(() => navigate("/")) // Redirect to the home page after updating
      .catch((err) => console.log(err));
  };

  return (
    <div className="container">
      <h1>Edit Note</h1>
      <form onSubmit={handleSubmit} style={{backgroundColor: '#D9EAFD',
    padding: '1rem',
    borderRadius: '.5rem'}}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            value={title} // Bind the value to the state
            onChange={(e) => setTitle(e.target.value)} // Update state on input change
            required
          />
        </div>
        <div className="mb-3">
          <label className="form-label">Content</label>
          <textarea
            className="form-control"
            value={content} // Bind the value to the state
            onChange={(e) => setContent(e.target.value)} // Update state on textarea change
            required
          />
        </div>
        <div style={{ display: 'flex', justifyContent: 'start', gap: '10px' }}>
        <button type="submit" className="btn btn-primary">Save Changes</button>
    <Link to="/" className="btn btn-secondary " type="button">Cancel</Link>
    {/* <button onClick={cancel} className="btn btn-primary" >Cancel</button> */}
   </div>
      </form>
    </div>
  );
};

export default EditNote;
