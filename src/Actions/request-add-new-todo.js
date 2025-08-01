const BASE_URL = 'http://localhost:3004/toDoList';

export const requestAddNewToDo = (text) => async (dispatch) => {
  dispatch({
    type: 'SET_LOADING_LOADER',
    payload: true,
  });

  try {
    const newToDo = await fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json;charset=utf-8' },
      body: JSON.stringify({
        title: text,
        completed: false,
      }),
    }).then((response) => response.json());
    console.log('Добавленно новое дело:', newToDo);

    dispatch({
      type: 'ADD_TODO',
      payload: newToDo,
    });
  } catch (error) {
    console.log('Ошибочка при добавлении задачи', error);
    dispatch({
      type: 'SET_ERROR_MESSAGE',
      payload: `Ошибочка при добавлении задачи: '${error.message}'`,
    });
  } finally {
    dispatch({
      type: 'SET_LOADING_LOADER',
      payload: false,
    });
  }
};
