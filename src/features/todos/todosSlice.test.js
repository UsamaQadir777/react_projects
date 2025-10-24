import todosReducer, { addTodo, deleteTodo } from "./todosSlice";

test("should add a new todo", () => {
  const initialState = { items: [], loading: false, error: null };
  const newState = todosReducer(initialState, addTodo("Test Task"));
  expect(newState.items.length).toBe(1);
  expect(newState.items[0].text).toBe("Test Task");
});

test("should delete a todo", () => {
  const initialState = { items: [{ id: 1, text: "Test" }], loading: false, error: null };
  const newState = todosReducer(initialState, deleteTodo(1));
  expect(newState.items.length).toBe(0);
});
