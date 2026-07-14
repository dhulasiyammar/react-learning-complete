import React from "react";
import { render, screen } from "@testing-library/react";
import TrackList from "./TrackList";

describe("TrackList", () => {
  it("renders tracks from the searchResults prop", () => {
    render(
      <TrackList
        searchResults={[
          {
            id: "1",
            name: "Rose",
            artist: "Diana",
            album: "A",
            uri: "spotify:track:1",
          },
        ]}
        onAdd={() => {}}
        isRemoval={false}
        onRemove={() => {}}
      />,
    );

    expect(screen.getByText("Rose")).toBeInTheDocument();
  });
});
