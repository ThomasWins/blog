import backgroundImage from "../../assets/app_images/fortpath.jpg";
import "../css/App.css";
import { useState, useEffect } from "react";

function Photos() {
  const [photos, setPhotos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  useEffect(() => {
    const fetchPhotos = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/photos");
        if (!response.ok) {
          throw new Error("Failed to fetch photos");
        }
        const data = await response.json();
        setPhotos(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPhotos();
  }, []);

  const handlePhotoClick = (photo) => {
    setSelectedPhoto(photo);
  };

  const closeModal = () => {
    setSelectedPhoto(null);
  };

  return (
    <>
      <div id="background_image">
        <img src={backgroundImage} alt="background" id="background_image_img" />
      </div>
      <div className="app-content">
        <h1>Photography</h1>
        
        {loading && <p>Loading photos...</p>}
        {error && <p style={{ color: "red" }}>Error: {error}</p>}
        
        {!loading && !error && photos.length > 0 ? (
          <div style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
            padding: "20px 0"
          }}>
            {photos.map((photo) => (
              <div key={photo._id} 
                style={{
                  cursor: "pointer",
                  overflow: "hidden",
                  borderRadius: "8px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                  transition: "transform 0.3s, box-shadow 0.3s"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "scale(1.05)";
                  e.currentTarget.style.boxShadow = "0 4px 16px rgba(0,0,0,0.2)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "scale(1)";
                  e.currentTarget.style.boxShadow = "0 2px 8px rgba(0,0,0,0.1)";
                }}
                onClick={() => handlePhotoClick(photo)}
              >
                <img 
                  src={photo.imageUrl} 
                  alt={photo.title}
                  style={{
                    width: "100%",
                    height: "250px",
                    objectFit: "cover",
                    display: "block"
                  }}
                />
                <div style={{
                  padding: "10px",
                  backgroundColor: "#f5f5f5"
                }}>
                  <p style={{
                    margin: "0",
                    fontSize: "14px",
                    fontWeight: "bold",
                    truncate: true,
                    whiteSpace: "nowrap",
                    overflow: "hidden",
                    textOverflow: "ellipsis"
                  }}>
                    {photo.title}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          !loading && <p>No photos available yet</p>
        )}
      </div>

      {selectedPhoto && (
        <div style={{
          position: "fixed",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0, 0, 0, 0.7)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 1000,
          overflow: "hidden"
        }}
        onClick={closeModal}
        >
          <div style={{
            backgroundColor: "white",
            borderRadius: "8px",
            padding: "30px",
            maxWidth: "600px",
            width: "90%",
            maxHeight: "90vh",
            overflow: "auto",
            boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
            position: "relative"
          }}
          onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={closeModal}
              style={{
                position: "sticky",
                top: "10px",
                right: "0",
                float: "right",
                backgroundColor: "white",
                border: "2px solid #ddd",
                borderRadius: "50%",
                width: "40px",
                height: "40px",
                fontSize: "24px",
                cursor: "pointer",
                color: "#666",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s",
                zIndex: 10
              }}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "#f5f5f5";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "white";
              }}
            >
              ✕
            </button>

            <div style={{ clear: "both" }}>
              <img 
                src={selectedPhoto.imageUrl} 
                alt={selectedPhoto.title}
                style={{
                  width: "100%",
                  borderRadius: "8px",
                  marginBottom: "20px",
                  objectFit: "contain",
                  maxHeight: "400px"
                }}
                onError={(e) => {
                  console.error("Image failed to load:", selectedPhoto.imageUrl);
                  e.target.style.display = "none";
                }}
              />

              <h2 style={{
                margin: "0 0 10px 0",
                color: "#333"
              }}>
                {selectedPhoto.title}
              </h2>

              <p style={{
                color: "#666",
                margin: "0 0 15px 0",
                fontSize: "14px",
                fontStyle: "italic"
              }}>
                {new Date(selectedPhoto.date).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "long",
                  day: "numeric"
                })}
              </p>

              <p style={{
                color: "#555",
                lineHeight: "1.6",
                margin: 0
              }}>
                {selectedPhoto.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Photos;
