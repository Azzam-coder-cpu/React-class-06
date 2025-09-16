import { createSlice } from "@reduxjs/toolkit";


// Define the initial state using that type
const initialState = {
  list : [
    {
        id : 'one',
        text : 'go to gym ',
        completed : false
    }
  ]
}

const todoSlice = createSlice({
  name: 'todo',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      state.list.push({
        id: Math.random().toString(),
        text: action.payload,
        completed: false,
      });
    },
    deleteTodo: (state, action) => {
      state.list = state.list.filter((todo) => todo.id !== action.payload);
    },
  },
});

export const { addTodo, deleteTodo } = todoSlice.actions;
export default todoSlice.reducer;

