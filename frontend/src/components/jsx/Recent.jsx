import backgroundImage from "../../assets/app_images/snow.jpg";
import "../css/App.css";

function Photos() {
  return (
    <>
        <div id="background_image">
            <img src={backgroundImage} alt="background" id="background_image_img" />
        </div>
    
        <div className="app-content">
            <h1>Recents</h1>
            <p>Timeline coming soon</p>
        </div>
    </>
  );
}

export default Photos;
