import "./shows.css";


export default function ShowDetails() {
  return <div className="show-details"></div>;
}

import { useState, useEffect } from "react";
import EpisodeList from "../episodes/EpisodeList";
import EpisodeDetails from "../episodes/EpisodeDetails";

export default function ShowDetails({ show }) {
  const [selectedEpisode, setSelectedEpisode] = useState(null);


  useEffect(() => {
    setSelectedEpisode(null);
  }, [show]);

  if (!show) {
    return <p>Please select a show to see its episodes.</p>;
  }

  return (
    <section>
      <h2>{show.name}</h2>
      <EpisodeList
        episodes={show.episodes}
        setSelectedEpisode={setSelectedEpisode}
      />

      {selectedEpisode ? (
        
        <EpisodeDetails episode={selectedEpisode} />
      ) : (
        <p>Pick an episode to see details.</p>
      )}
    </section>
  );
}
