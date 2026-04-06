import "./index.css";
import defaultImage from "./assets/1652809938665.jpg";
import hoverImage from "./assets/4d17f37b-b559-4b47-9ebb-2c8d0b1ec429.png";
import CursorSpotlightImage from "./features/cursorSpotlight";

function App() {
  return (
    <main className="app">
      <div className="content">
        <CursorSpotlightImage
          baseImage={defaultImage}
          revealImage={hoverImage}
          radius={100}
          baseAlt="Imagem base"
          revealAlt="Imagem revelada no cursor"
        />
      </div>
    </main>
  );
}

export default App;
