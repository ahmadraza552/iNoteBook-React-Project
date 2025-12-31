// src/context/notes/NoteState.js
import React, { useState } from 'react';
import noteContext from './noteContext';

const NoteState = (props) => {
  const host="http://localhost:5000"
   const notesInitial=[]
   const [notes,setNotes]=useState(notesInitial)

  //  Get all notes
   const getNotes = async () => {
  // Api call
  const response= await fetch(`${host}/api/notes/fetchallnotes`,{
    method:'GET',
    headers:{
      "Content-Type":"application/json",
      "auth-token":localStorage.getItem("token") 
    }
    
  });
   const json= await response.json()
   console.log(json)
   setNotes(json)
}

  //  Add a Note 
 const addNote = async (title, description, tag) => {
  const response = await fetch(`${host}/api/notes/addnote`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      "auth-token": localStorage.getItem("token")
    },
    body: JSON.stringify({ title, description, tag })
  });

  const note = await response.json();
  setNotes(notes.concat(note));   // safe
  
};

  //  Delete a Note
const deleteNote = async (id) => {
// Api call
  const response=await fetch(`${host}/api/notes/deletenote/${id}`, {
    method: "DELETE",
    headers: {
      'Content-Type':'application/json',
      "auth-token": localStorage.getItem("token"),
    },
    // body:JSON.stringify({ title,description,tag})
  });
  // const json= await response.json();

  const newNotes = notes.filter((note) => note._id !== id);
  setNotes(newNotes);
};

  //  Edit a Note 
const editNote= async(id,title,description,tag)=>{
  // Api call
  const response= await fetch(`${host}/api/notes/updatenote/${id}`,{
    method:'PUT',
    headers:{
      'Content-Type':'application/json',
      "auth-token":localStorage.getItem("token") 
    }, 
    body:JSON.stringify({title,description,tag})
  });
  const data =await response.json();
  console.log(response);



// logic to edit in client 
  for (let index = 0; index < notes.length; index++) {
    const element = notes[index];
    if (element._id === id){  
        element.title=title;
        element.description=description;
        element.tag=tag;
    }
    
  }
  
 }
  return (
    <noteContext.Provider value={{ notes, addNote, deleteNote, editNote ,getNotes}}>

      {props.children}
    </noteContext.Provider>
  ); 
}

export default NoteState;
