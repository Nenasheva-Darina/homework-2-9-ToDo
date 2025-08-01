import { useEffect } from 'react';
import styles from './App.module.css';
import { AddForm, TodoItem, SortIMG, ErrorBlock, Search } from './components';
import { loadToDoList } from './Actions';
import {
  selectSearchFlag,
  selectFilteredAndSortedTodos,
  selectisLoadingLoader,
} from './Selectors';
import { useDispatch, useSelector } from 'react-redux';

export const App = () => {
  const dispatch = useDispatch();

  const searchFlag = useSelector(selectSearchFlag);
  const isLoadingLoader = useSelector(selectisLoadingLoader);

  const filteredAndSortedTodos = useSelector(selectFilteredAndSortedTodos);

  useEffect(() => {
    dispatch(loadToDoList());
  }, [dispatch]);

  return (
    <>
      <div className={styles.boxToDo}>
        <ErrorBlock />

        <h1> Мой список дел </h1>

        <div className={styles.boxToDo1Div}>
          <Search />

          {!searchFlag && <AddForm />}

          <SortIMG />
        </div>

        <div className={styles.content}>
          {isLoadingLoader ? <div className={styles.loader}></div> : null}

          {filteredAndSortedTodos.map((todo) => (
            <TodoItem key={todo.id} {...todo} />
          ))}
        </div>
      </div>
    </>
  );
};

// json-server --watch db.json --port 3004
