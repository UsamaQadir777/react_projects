export const fetchFakeTodos = () => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const data = [
          { id: 1, text: "Learn Redux Toolkit" },
          { id: 2, text: "Build async todo app" },
        ];
        Math.random() > 0.2 ? resolve(data) : reject(new Error("Failed to load todos"));
      }, 1500);
    });
  };
  