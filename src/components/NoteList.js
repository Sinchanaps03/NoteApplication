import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const NoteList = () => {

    let baseApiUrl = 'http://localhost:5000/api';
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    axios.get(`${baseApiUrl}/notes`)
      .then(res => setNotes(res.data))
      .catch(err => console.log(err));
  }, []);

  const deleteNote = (id) => {
    axios.delete(`${baseApiUrl}/notes/${id}`)
      .then(() => setNotes(notes.filter(note => note._id !== id)))
      .catch(err => console.log(err));
  };

  return (
    <div className="container">
    <h1 className="my-4">Notes</h1>
    <Link to="/add" className="btn btn=primary" style={{fontSize:'2.5rem'}} ><i className="bi bi-plus-circle-fill"></i></Link>
    <ul className="list-group" >
      {notes.map(note => (
       <li className="list-group-item mb-3" style={{ backgroundColor: '#D9EAFD' }} key={note._id}>
  <h2>{note.title}</h2>
  <p>{note.content}</p>
  <Link to={`/edit/${note._id}`} className="btn btn-warning me-2">
    <i className="bi bi-pencil-fill"></i>
  </Link>
  <button className="btn btn-danger" onClick={() => deleteNote(note._id)}>
    <i className="bi bi-trash-fill"></i>
  </button>
</li>

      
      ))}
    </ul>
  </div>
  
  );
};

export default NoteList;
