import { useState } from "react";
import room from "./Room";
import ImageGalleryPreview from "../../components/Room/ImageGalleryPreview";
import ImageGalleryModal from "../../components/Room/ImageGalleryModal";
import RoomLayout from "../../components/Room/RoomLayout/RoomLayout";


const RoomPage = () => {
  const [showGallery, setShowGallery] = useState(false);
  return (
    <>
      <ImageGalleryPreview
        images={room.images}
        title={room.title}
        openGallery={() => setShowGallery(true)}
      />
      {showGallery && (
        <ImageGalleryModal
          images={room.images}
          close={() => setShowGallery(false)}
        />
      )}
      <RoomLayout room={room} />
    </>
  );
};

export default RoomPage;
