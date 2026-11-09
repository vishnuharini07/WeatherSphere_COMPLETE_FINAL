function PlaceImage({ image, location }) {
  if (!image) {
    return (
      <div className="place-image-placeholder">
        <span>{location?.name || "Location"}</span>
      </div>
    );
  }

  return (
    <div className="place-image-card">
      <img
        src={image.url}
        alt={location?.name || "Location"}
        onError={(e) => {
          e.currentTarget.style.display = "none";
        }}
      />

      <div className="place-image-overlay">
        <span>EXPLORE</span>
        <h3>{location?.name}</h3>
      </div>
    </div>
  );
}

export default PlaceImage;