//import "./Playlists.css";
import React from "react";
import "./PlayLists.css";
import TrackList from "../TrackList/TrackList";
export default function Playlist(props) {
  // constructor(props) {
  //   super(props);
  //   this.props.onNameChange = this.handleNameChange.bind(this);
  // };

  const handleNameChange = (event) => {
    props.onNameChange(event.target.value);
  };
  return (
    <div className="Playlist">
      <input value={props.playlistName} onChange={handleNameChange} />

      <TrackList
        tracks={props.playlistTracks}
        isRemoval={true}
        onRemove={props.onRemove}
      />
      <button className="Playlist-save" onClick={props.onSave}>
        SAVE TO SPOTIFY
      </button>
    </div>
  );
}
