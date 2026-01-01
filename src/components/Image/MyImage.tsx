import styles from './Image.module.css';

type ImageProps = {
  link: string;
};

function MyImage({ link }: ImageProps) {
  return (
    <img src={link} alt="Image" className={styles.image} />
  );
}

export default MyImage;
