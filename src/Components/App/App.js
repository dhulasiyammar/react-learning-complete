import React from "react";

import "./App.css";

import Playlist from "../Playlist/Playlist";
import SearchBar from "../SearchBar/SearchBar";
import SearchResults from "../SearchResults/SearchResults";
import Spotify from "../../util/Spotify";

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      searchResults: [
        { name: "name", artist: "artist", album: "album", id: 1 },
      ],
      playlistName: "Playlist favorite",
      playlistTracks: [
        { name: "name", artist: "artist", album: "album", id: 2 },
      ],
    };

    this.savePlaylist = this.savePlaylist.bind(this);
    this.updatePlaylistName = this.updatePlaylistName.bind(this);
    this.addTrack = this.addTrack.bind(this);
    this.onRemove = this.onRemove.bind(this);
    this.search = this.search.bind(this);
  }

  componentDidMount() {
    const params = new URLSearchParams(window.location.search);
    if (params.get("code") || params.get("error")) {
      Spotify.getAccessToken().catch((err) => {
        console.error("Spotify auth initialization failed", err);
      });
    }
  }

  savePlaylist() {
    const trackURIs = this.state.playlistTracks.map((track) => track.uri);

    console.log("Saving playlist with URIs:", trackURIs);

    this.setState({
      playlistName: "Playlist favorite",
      playlistTracks: [],
    });
  }
  updatePlaylistName(name) {
    this.setState({ playlistName: name });
  }

  addTrack(track) {
    let tracks = this.state.playlistTracks;
    if (tracks.find((savedTrack) => savedTrack.id === track.id)) {
      return;
    }
    tracks.push(track);
    this.setState({ playlistTracks: tracks });
  }

  onRemove(track) {
    let tracks = this.state.playlistTracks;
    tracks = tracks.filter((currentTrack) => currentTrack.id !== track.id);
    this.setState({ playlistTracks: tracks });
  }

  search(searchTerm) {
    Spotify.search(searchTerm)
      .then((results) => {
        this.setState({ searchResults: results });
      })
      .catch(() => {
        this.setState({ searchResults: [] });
      });
  }

  savePlaylist() {
    const trackURIs = this.state.playlistTracks.map((track) => track.uri);
    Spotify.savePlaylist(this.state.playlistName, trackURIs).then(() => {
      this.setState({
        playlistName: "New Playlist",
        playlistTracks: [],
      });
    });
  }

  render() {
    return (
      <div>
        <h1>
          Ja<span className="highlight">mmm</span>ing
        </h1>
        <div className="App">
          <SearchBar onSearch={this.search} />

          <div className="App-playlist">
            <SearchResults
              searchResults={this.state.searchResults}
              onAdd={this.addTrack}
            />
            <Playlist
              playlistName={this.state.playlistName}
              playlistTracks={this.state.playlistTracks}
              onRemove={this.onRemove}
              onAdd={this.addTrack}
              onNameChange={this.updatePlaylistName}
              onSave={this.savePlaylist}
            />
          </div>
        </div>
      </div>
    );
  }
}
export default App;
