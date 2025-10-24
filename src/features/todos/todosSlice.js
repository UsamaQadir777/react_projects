import { createSlice, nanoid } from "@reduxjs/toolkit";
import { fetchTodos } from "./todosThunks";
import { saveTodosToLocalStorage, loadTodosFromLocalStorage } from "../../utils/localStorage";

const todosSlice = createSlice({
  name: "todos",
  initialState: {
    items: loadTodosFromLocalStorage(),
    loading: false,
    error: null,
  },
  reducers: {
    addTodo: (state, action) => {
      state.items.push({ id: nanoid(), text: action.payload, completed: false });
      saveTodosToLocalStorage(state.items);
    },
    deleteTodo: (state, action) => {
      state.items = state.items.filter((todo) => todo.id !== action.payload);
      saveTodosToLocalStorage(state.items);
    },
    toggleComplete: (state, action) => {
      const todo = state.items.find((t) => t.id === action.payload);
      if (todo) todo.completed = !todo.completed;
      saveTodosToLocalStorage(state.items);
      console.log("Toggling:", action.payload, state.items);

    },
    editTodo: (state, action) => {
      const { id, newText } = action.payload;
      const todo = state.items.find((t) => t.id === id);
      if (todo) todo.text = newText;
      saveTodosToLocalStorage(state.items);
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false;
        if (state.items.length === 0) {
          state.items = action.payload.map((t) => ({ ...t, completed: false }));
          saveTodosToLocalStorage(state.items);
        }
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { addTodo, deleteTodo, toggleComplete, editTodo } = todosSlice.actions;
export default todosSlice.reducer;
export {fetchTodos} from "./todosThunks";