import styles from "./ImageGalleryModal.module.css";

const ImageGalleryModal = ({ images = [], close }) => {

  return (
    <div className={styles.overlay}>

      <button
        className={styles.back}
        onClick={close}
      >
        ← Back
      </button>

      <div className={styles.grid}>
        {images.map((img, i) => (
          <img
            key={i}
            src={img}
            alt={`Room image ${i}`}
            loading="lazy"
          />
        ))}
      </div>

    </div>
  );
};

export default ImageGalleryModal;