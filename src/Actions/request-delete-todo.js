const BASE_URL = 'http://localhost:3004/toDoList';

export const requestDeleteToDo = (id) => async (dispatch) => {
  dispatch({
    type: 'SET_LOADING_LOADER',
    payload: true,
  });

  try {
    const newToDoDelete = await fetch(`${BASE_URL}/${id}`, {
      method: 'DELETE',
    });

    console.log('Дело было удалено:', id);
    dispatch({
      type: 'DELETE_TODO',
      payload: id,
    });
  } catch (error) {
    console.log('Ошибочка при удалении задачи:', error);
    dispatch({
      type: 'SET_ERROR_MESSAGE',
      payload: `Ошибочка при удалении задачи: '${error.message}'`,
    });
  } finally {
    dispatch({
      type: 'SET_LOADING_LOADER',
      payload: false,
    });
  }
};
