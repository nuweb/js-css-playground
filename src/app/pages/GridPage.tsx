import styles from './grid.module.css';

export default function GridPage() {
  return (
    <div className={styles['grid-container']}>
      <div className={`${styles['item']} ${styles['item-1']}`}>column 1 row 1 - span 2 columns and 2 rows</div>
      <div className={`${styles['item']} ${styles['item-2']}`}>column 2 row 1</div>
      <div className={`${styles['item']} ${styles['item-3']}`}>column 3 row 1</div>
      <div className={`${styles['item']} ${styles['item-4']}`}>column 1 row 2</div>
    </div>
  );
}
