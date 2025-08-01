const BASE_URL = 'http://localhost:3004/toDoList';

export const loadToDoList = () => async (dispatch) => {
  dispatch({
    type: 'SET_LOADING_LOADER',
    payload: true,
  });
  try {
    const loadedToDoList = await fetch(BASE_URL).then((response) =>
      response.json()
    );
    dispatch({
      type: 'SET_TODO_LIST',
      payload: loadedToDoList,
    });
  } catch (error) {
    console.log('Ошибочка при выборке задач todos', error);
    dispatch({
      type: 'SET_ERROR_MESSAGE',
      payload: `Ошибочка при выборке задач todos: '${error.message}'`,
    });
  } finally {
    dispatch({
      type: 'SET_LOADING_LOADER',
      payload: false,
    });
  }
};
