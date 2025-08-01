export const initialToDoState = {
  toDoList: [],
  isLoadingLoader: false,
  inputValue: '',
  errorMessage: '',
};

export const todoReducer = (state = initialToDoState, action) => {
  const { type, payload } = action;
  switch (type) {
    case 'SET_TODO_LIST':
      //
      return {
        ...state,
        toDoList: payload,
      };
    case 'ADD_TODO':
      //
      return {
        ...state,
        toDoList: [payload, ...state.toDoList],
      };
    case 'UPDATE_TODO':
      //
      return {
        ...state,
        toDoList: state.toDoList.map((todo) =>
          todo.id === payload.id ? { ...todo, ...payload } : todo
        ),
      };
    case 'DELETE_TODO':
      //
      return {
        ...state,
        toDoList: state.toDoList.filter((todo) => todo.id !== payload),
      };
    case 'SET_LOADING_LOADER':
      //
      return {
        ...state,
        isLoadingLoader: payload,
      };
    case 'SET_INPUT_VALUE':
      //
      return {
        ...state,
        inputValue: payload,
      };

    case 'SET_ERROR_MESSAGE':
      //
      return {
        ...state,
        errorMessage: payload,
      };

    default:
      return state;
  }
};
