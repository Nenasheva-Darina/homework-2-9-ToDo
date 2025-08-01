import { useSelector } from 'react-redux';
import { selectErrorMessage } from '../../Selectors';
import styles from './ErrorBlock.module.css';

export const ErrorBlock = () => {
  const errorMessage = useSelector(selectErrorMessage);

  return <div className={styles.errorBlock}>{errorMessage}</div>;
};
