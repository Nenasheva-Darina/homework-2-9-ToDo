import React, { useState, useEffect } from 'react';
import styles from './SortIMG.module.css';
import { useDispatch, useSelector } from 'react-redux';
import { toggleAlphabeticalSort } from '../../Actions';
import { selectIsAlphabeticalSortEnabled } from '../../Selectors';

export const SortIMG = () => {
  const [iconSrc, setIconSrc] = useState('/images/iconsBlueSort.png');

  const dispatch = useDispatch();

  const isAlphabeticalSortEnabled = useSelector(
    selectIsAlphabeticalSortEnabled
  );

  useEffect(() => {
    setIconSrc(
      isAlphabeticalSortEnabled
        ? '/images/iconsWhiteSort.png'
        : '/images/iconsBlueSort.png'
    );
  }, [isAlphabeticalSortEnabled]);

  const handleClick = () => {
    dispatch(toggleAlphabeticalSort());
  };

  const backgroundClass = isAlphabeticalSortEnabled
    ? styles.backgroundChanged
    : '';

  return (
    <>
      <img
        className={`${styles.boxIMG} ${backgroundClass}`}
        src={iconSrc}
        alt="Сортировать"
        onClick={handleClick}
      />
    </>
  );
};
