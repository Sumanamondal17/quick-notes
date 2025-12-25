import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  notes:localStorage.getItem("notes")
  ? JSON.parse(localStorage.getItem("notes"))
  :[]
}

export const makeSlice = createSlice({
  name: 'note',
  initialState,
  reducers: {
    addToNotes: (state,action) => {
      const note=action.payload;
      state.notes.push(note);
      localStorage.setItem("notes",JSON.stringify(state.notes))
    },
    updateToNotes: (state,action) => {
      const note=action.payload;
        const index=state.notes.findIndex((item)=>
          item._id===note._id);

        if(index>=0){
          state.notes[index]=note;
          localStorage.setItem("notes",JSON.stringify(state.notes));

        }
    },
    resetAllNotes: (state) => {
        state.notes=[];
        localStorage.removeItem("notes");
    },
    removeFromNotes: (state, action) => {
      const noteId=action.payload;
      console.log(noteId)
      const index=state.notes.findIndex((item)=>item._id===noteId);
      if(index>=0){
        state.notes.splice(index,1);
        localStorage.setItem("pastes",JSON.stringify(state.notes));

      }
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToNotes, updateToNotes, resetAllNotes,removeFromNotes } = makeSlice.actions

export default makeSlice.reducer