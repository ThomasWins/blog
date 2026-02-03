import { useEffect, useState } from "react";
import backgroundImage from "../../assets/app_images/everest.webp";
import "../css/App.css";

function App() {
  const [status, setStatus] = useState("Loading...");

  useEffect(() => {
    fetch("/api/health")
      .then(res => res.json())
      .then(data => setStatus(data.status))
      .catch(() => setStatus("Error contacting backend"));
  }, []);

  return (
    <>
      <div id="background_image">
        <img src={backgroundImage} alt="background" id="background_image_img" />
      </div>
      <div className="app-content">
        <h1>Thomas Winslow</h1>
        <p>This is still a work in progress. Tune in for more updates</p>
      </div>
    </>
  );
}

export default App;
