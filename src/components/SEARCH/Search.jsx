import { useRef, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './Search.module.css';
import { setSearchFlag, setSearchInputValue } from '../../Actions';
import { selectSearchInputValue, selectSearchFlag } from '../../Selectors';

export const Search = () => {
  const dispatch = useDispatch();

  const searchInputValue = useSelector(selectSearchInputValue);
  const searchFlag = useSelector(selectSearchFlag);

  const searchInputRef = useRef(null);

  useEffect(() => {
    if (searchFlag) {
      searchInputRef.current.focus();
    }
  }, [searchFlag]);

  const searchClasses = searchFlag ? styles.completed : '';

  const onClickSetSearchFlag = () => {
    if (searchFlag) {
      dispatch(setSearchInputValue(''));
    }
    dispatch(setSearchFlag(!searchFlag));
  };

  const handleSearchInputChange = (event) => {
    dispatch(setSearchInputValue(event.target.value));
  };

  return (
    <>
      <img
        className={searchClasses}
        src="/images/search.png"
        alt="Perform a search"
        onClick={onClickSetSearchFlag}
      />
      {searchFlag && (
        <input
          type="text"
          placeholder="Что ищем?"
          className={styles.newToDoInput}
          value={searchInputValue}
          ref={searchInputRef}
          onChange={handleSearchInputChange}
        />
      )}
    </>
  );
};
