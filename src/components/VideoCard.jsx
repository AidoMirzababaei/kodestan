import { APARAT_VIDEOS } from "../config.js";
import { HOME } from "../home.js";
import Reveal from "./Reveal.jsx";

export default function VideoCard({ id, title, lang }) {
  const videoId = APARAT_VIDEOS[id];
  const V = HOME[lang];

  return (
    <Reveal as="section" className="card video-card">
      <h2>{title}</h2>
      {videoId ? (
        <>
          <div className="video-frame">
            <iframe
              src={`https://www.aparat.com/video/video/embed/videohash/${videoId}/vt/frame`}
              title={title}
              loading="lazy"
              allowFullScreen
            />
          </div>
          <a className="small" href={`https://www.aparat.com/v/${videoId}`} target="_blank" rel="noreferrer">
            {V.watch}
          </a>
        </>
      ) : (
        <p className="muted">{V.soon}</p>
      )}
    </Reveal>
  );
}
