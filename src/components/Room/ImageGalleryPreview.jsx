import styles from "./ImageGalleryPreview.module.css";
import { FiShare, FiHeart } from "react-icons/fi";

const ImageGalleryPreview = ({ images = [], title, openGallery }) => {

  const previewImages = images.slice(0, 5);

  return (
    <div className={styles.container} id="photos">

      {/* Title Row */}
      <div className={styles.header}>
        <h1 className={styles.title}>{title}</h1>

        <div className={styles.actions}>
          <button className={styles.iconBtn}>
            <FiShare /> Share
          </button>

          <button className={styles.iconBtn}>
            <FiHeart /> Save
          </button>
        </div>
      </div>

      {/* Gallery */}
      <div className={styles.gallery}>

        <div className={styles.main} onClick={openGallery}>
          <img src={previewImages[0]} alt="" />
        </div>

        <div className={styles.side}>
          {previewImages.slice(1).map((img, i) => (
            <img key={i} src={img} alt="" onClick={openGallery} />
          ))}
        </div>

        {images.length > 5 && (
          <button
            className={styles.showBtn}
            onClick={(e) => {
              e.stopPropagation();
              openGallery();
            }}
          >
            Show all photos
          </button>
        )}

      </div>

    </div>
  );
};

export default ImageGalleryPreview;