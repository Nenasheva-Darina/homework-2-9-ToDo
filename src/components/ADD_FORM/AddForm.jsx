import { useDispatch, useSelector } from 'react-redux';
import {
  setToDoInputValue,
  setToDoErrorMessage,
  requestAddNewToDo,
} from '../../Actions';
import { selectIsCreating, selectInputValue } from '../../Selectors';
import styles from './AddForm.module.css';

export const AddForm = () => {
  const dispatch = useDispatch();

  const inputValue = useSelector(selectInputValue);
  const isCreating = useSelector(selectIsCreating);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (inputValue.trim() === '') {
      dispatch(setToDoErrorMessage('Упс...Кажется вы забыли написать задачу'));
      return;
    }
    dispatch(requestAddNewToDo(inputValue));
    dispatch(setToDoInputValue(''));
  };

  return (
    <form className={styles.addForm} onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Какое приключение на сегодня?"
        className={styles.newToDoInput}
        value={inputValue}
        onChange={(event) => dispatch(setToDoInputValue(event.target.value))}
      />

      <button disabled={isCreating} className={styles.button} type="submit">
        Добавить
      </button>
    </form>
  );
};
