import { createAsyncThunk } from "@reduxjs/toolkit";
import { fetchFakeTodos } from "../../api/fakeTodoApi";

 const fetchTodos = createAsyncThunk("todos/fetchTodos", async () => {
  const response = await fetchFakeTodos();
  return response;
});

export { fetchTodos };
