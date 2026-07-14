import React from "react";
import "./TrackList.css";
import Track from "../Track/Track";

export default function TrackList(props) {
  const tracksToRender =
    props.searchResults || props.searchResult || props.tracks || [];

  const tracks = Array.isArray(tracksToRender)
    ? tracksToRender.map((track) => (
        <Track
          track={track}
          key={track.id}
          onAdd={props.onAdd}
          isRemoval={props.isRemoval}
          onRemove={props.onRemove}
        />
      ))
    : null;

  return <div className="TrackList">{tracks}</div>;
}
