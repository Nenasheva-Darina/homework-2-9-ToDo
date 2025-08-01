import { useRef, useEffect, useState } from 'react';
import styles from './TodoItem.module.css';
import { useDispatch } from 'react-redux';
import { updateToDoList, requestDeleteToDo } from '../../Actions';

export const TodoItem = ({ id, title, completed }) => {
  const [editModeInputToDo, setEditModeInputToDo] = useState(false);

  const inputRef = useRef(null);

  const dispatch = useDispatch();

  useEffect(() => {
    if (editModeInputToDo) {
      inputRef.current.focus();
    }
  }, [editModeInputToDo]);

  const handleDelete = async (event) => {
    event.stopPropagation();
    try {
      await dispatch(requestDeleteToDo(id));
    } catch (error) {
      console.error('Delete error:', error);
    }
  };

  const requestEditToDo = async (event) => {
    event.stopPropagation();
    setEditModeInputToDo(true);
  };

  const handleCheckboxChange = () => {
    dispatch(updateToDoList(id, { completed: !completed, title }));
  };

  const handleSave = () => {
    dispatch(updateToDoList(id, { completed, title: inputRef.current.value }));

    setEditModeInputToDo(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      handleSave();
    }
  };

  const textClasses = completed
    ? `${styles.title} ${styles.completed}`
    : styles.title;

  const divClasses = completed
    ? `${styles.toDoList} ${styles.completedToDo}`
    : styles.toDoList;

  return (
    <div key={id} className={divClasses}>
      <input
        className={styles.boxCheck}
        type="checkbox"
        checked={completed}
        onChange={handleCheckboxChange}
      />

      {editModeInputToDo ? (
        <input
          type="text"
          ref={inputRef}
          defaultValue={title}
          className={styles.newToDoInputList}
          onBlur={handleSave}
          onKeyDown={handleKeyDown}
        />
      ) : (
        <span className={textClasses} onClick={(e) => e.stopPropagation()}>
          {title}
        </span>
      )}

      <div className={styles.boxIMG}>
        <img
          src="/images/delete.png"
          alt="Mark as Complete"
          onClick={handleDelete}
        />

        <img
          src="/images/edit.png"
          alt="Mark as Complete"
          onClick={requestEditToDo}
        />
      </div>
    </div>
  );
};
