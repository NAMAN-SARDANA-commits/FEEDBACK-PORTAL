import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import legacyMarkup from "./legacyMarkup.html?raw";
import { initializeLegacyApp } from "./legacy";
import "./style.css";
import "./app.css";

// Shared application information is available to child components through Context.
const AppContext = createContext(null);

const appImages = [
  {
    src: "https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=120&h=120&fit=crop",
    alt: "Books in a library",
  },
  {
    src: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=120&h=120&fit=crop",
    alt: "University campus",
  },
  {
    src: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=120&h=120&fit=crop",
    alt: "Student writing notes",
  },
];

function LoadingScreen() {
  // useContext receives the shared values supplied by AppContext.Provider.
  const { appName, loadingMessage } = useContext(AppContext);

  return (
    <main className="react-loader-screen">
      <div className="react-loader-glow react-loader-glow-one" />
      <div className="react-loader-glow react-loader-glow-two" />
      <section className="react-loader-card">
        <div className="react-loader-icon">🎓</div>
        <h1>{appName}</h1>
        <p>{loadingMessage}</p>
        <div className="react-loader-image-row" aria-label="Student learning images">
          {appImages.map((image) => (
            <img key={image.src} src={image.src} alt={image.alt} />
          ))}
        </div>
        <div className="react-loader-track"><span /></div>
        <small>Loading your portal</small>
      </section>
    </main>
  );
}

function AppContent() {
  const [ready, setReady] = useState(false);
  // useRef keeps this guard between renders without causing another render.
  const initializedRef = useRef(false);

  // Promise handles the asynchronous startup delay before showing the portal.
  useEffect(() => {
    let isActive = true;

    const prepareApplication = () =>
      new Promise((resolve) => {
        window.setTimeout(resolve, 1200);
      });

    prepareApplication().then(() => {
      if (isActive) setReady(true);
    });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    if (ready && !initializedRef.current) {
      initializedRef.current = true;
      initializeLegacyApp();
    }
  }, [ready]);

  if (!ready) return <LoadingScreen />;

  return <div id="react-legacy-root" dangerouslySetInnerHTML={{ __html: legacyMarkup }} />;
}

export default function App() {
  const contextValue = {
    appName: "Student Feedback System",
    loadingMessage: "Preparing your dashboard...",
  };

  return (
    <AppContext.Provider value={contextValue}>
      <AppContent />
    </AppContext.Provider>
  );
}
