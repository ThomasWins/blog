import backgroundImage from "../../assets/app_images/fortpath.jpg";
import "../css/App.css";

function Photos() {
  return (
    <>
    <div id="background_image">
        <img src={backgroundImage} alt="background" id="background_image_img" />
    </div>
    <div className="app-content">
      <h1>Photography</h1>
      <p>Photo gallery coming soon</p>
    </div>
    </>
  );
}

export default Photos;
