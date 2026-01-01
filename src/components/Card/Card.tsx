import styles from './Card.module.css';
import { ReactNode } from 'react';

type CardProps = {
  h1text: string;
  text: string;
  bgcolor: string;
  children: ReactNode;
};

function Card({ h1text, text, children, bgcolor }: CardProps) {
  return (
    <div
      className={styles.card}
      style={{ backgroundColor: bgcolor }}
    >
      <div className={styles.container}>
        <h1 className={styles.title}>{h1text}</h1>
        <p className={styles.text}>{text}</p>

        <div className={styles.buttonArt}>
          <p>Детальнiше</p>
        </div>
      </div>

      <div className={styles.art}>
        {children}
      </div>
    </div>
  );
}

export default Card;
