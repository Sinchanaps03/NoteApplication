import React, { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import "bootstrap-icons/font/bootstrap-icons.css";

const AddNote = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    axios.post("http://localhost:5000/api/notes", { title, content })
      .then(
        () => alert('Note Added successfully'),
            navigate("/")
       )
      .catch(err => console.log(err));
  };

  const cancel = (e)=>{
    e.preventDefault();
    navigate("/");
       
  }


  return (
    <div className="container">
  <h1 className="my-4">Add Note</h1>
  <form onSubmit={handleSubmit} style={{backgroundColor: '#D9EAFD',
    padding: '1rem',
    borderRadius: '.5rem'}}>
    <div className="mb-3">
      <label className="form-label">Title</label>
      <input
        type="text"
        className="form-control"
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
    </div>
    <div className="mb-3">
      <label className="form-label">Content</label>
      <textarea
        className="form-control"
        placeholder="Content"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      />
    </div>
    <div style={{ display: 'flex', justifyContent: 'start', gap: '10px' }}>
   <button type="submit" className="btn btn-primary">Add Note</button>
    <Link to="/" className="btn btn-secondary " type="button">Cancel</Link>
    {/* <button onClick={cancel} className="btn btn-primary" >Cancel</button> */}
   </div>
  </form>
</div>

  );
};

export default AddNote;
