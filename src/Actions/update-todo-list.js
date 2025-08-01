const BASE_URL = 'http://localhost:3004/toDoList';

export const updateToDoList = (id, updateTodo) => async (dispatch) => {
  dispatch({
    type: 'SET_LOADING_LOADER',
    payload: true,
  });
  try {
    const response = await fetch(`${BASE_URL}/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json;charset=utf-8' },
      body: JSON.stringify(updateTodo),
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Ошибка ${response.status}: ${errorText}`);
    }

    const updatedToDo = await response.json();

    dispatch({
      type: 'UPDATE_TODO',
      payload: updatedToDo,
    });

    console.log('Задача обновлена:', updatedToDo);
  } catch (error) {
    console.log('Ошибочка при обновлении задачи:', error);
    dispatch({
      type: 'SET_ERROR_MESSAGE',
      payload: `Ошибочка при обновлении задачи: '${error.message}'`,
    });
  } finally {
    dispatch({
      type: 'SET_LOADING_LOADER',
      payload: false,
    });
  }
};
