import React, { useContext, useEffect, useRef , useState} from 'react';
import Noteitems from "./Noteitems";
import AddNotes from "./AddNotes";
import noteContext from "../context/notes/noteContext";
import { useNavigate } from 'react-router-dom';

const Notes = (props) => {
  const navigate=useNavigate();
  const context = useContext(noteContext);
  const { notes, getNotes,editNote} = context;
  useEffect(() => {
    if(localStorage.getItem("token")){
       getNotes()
    }else{
      navigate("/login");
    }
   
    // eslint-disable-next-line
  }, []);
  
  const ref = useRef(null)
  const refClose = useRef(null)
const [note, setNote] = useState({id:"",etitle: "",edescription: "",etag: ""});

  const updateNote = (currentNote) => {
    ref.current.click();
    setNote({id:currentNote._id, etitle: currentNote.title, edescription: currentNote.description, etag:currentNote.tag})
   
  }


   const handleClick = (e) => {
     console.log("Updating the note...",note)
      editNote(note.id, note.etitle, note.edescription,note.etag);
      refClose.current.click();
      props.showAlert("Updated successfuly","success")
        
    };

    const onChange = (e) => {
        setNote({ ...note, [e.target.name]: e.target.value });
    };

  return (
    <>
      {/* Form sirf yahan render ho raha hai */}
      <AddNotes showAlert={props.showAlert} />
      <button ref={ref} type="button" className="btn btn-primary d-none
      " data-bs-toggle="modal" data-bs-target="#exampleModal">
        Launch demo modal
      </button>
      <div className="modal fade " id="exampleModal" tabIndex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content">
            <div className="modal-header">
              <h1 className="modal-title fs-5" id="exampleModalLabel">Edit Note</h1>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
            </div>
            <div className="modal-body my-3">
              <form>
                <div className="mb-3">
                  <label htmlFor="title" className="form-label">Title</label>
                  <input type="text" className="form-control" id="etitle" name="etitle" value={note.etitle} aria-describedby="emailHelp" onChange={onChange} required />
                </div>

                <div className="mb-3">
                  <label htmlFor="edescription" className="form-label">Description</label>
                  <input type="text" className="form-control" id="edescription" name="edescription" value={note.edescription} onChange={onChange} minLength={5} required
                  />
                </div>

                <div className="mb-3">
                  <label htmlFor="tag" className="form-label">Tag</label>
                  <input type="text" className="form-control" id="etag" name="etag" value={note.etag} onChange={onChange} required
                  />
                </div>

              </form>
            </div>
            <div className="modal-footer">
              <button ref={refClose} type="button" className="btn btn-secondary" data-bs-dismiss="modal">Close</button>
              <button onClick={handleClick} type="button" className="btn btn-primary">Update Notes</button>
            </div>
          </div>
        </div>
      </div>
      <div className='row my-3'>
        <h2>Your Notes</h2>
        {notes.length === 0 && <p>No notes to display</p>}
        {notes.map((note) => (
          <Noteitems key={note._id} updateNote={updateNote} showAlert={props.showAlert} note={note} />
        ))}
      </div>
    </>
  )
}

export default Notes;
