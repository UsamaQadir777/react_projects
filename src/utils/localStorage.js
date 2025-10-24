
export const saveTodosToLocalStorage = (todos) => {
  try {
    const serializedData = JSON.stringify(todos);
    localStorage.setItem("todos", serializedData);
  } catch (error) {
    console.error("Error saving todos:", error);
  }
};

export const loadTodosFromLocalStorage = () => {
  try {
    const serializedData = localStorage.getItem("todos");
    if (serializedData === null) return [];
    return JSON.parse(serializedData);
  } catch (error) {
    console.error("Error loading todos:", error);
    return [];
  }
};
