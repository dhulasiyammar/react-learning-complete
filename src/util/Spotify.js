const clientId = "2b49bab19eab4034854b8b304eeb07f3";
//const clientId = "b92629938cf14a5f9aa2cf8543d6deb9";
const scopes = "user-read-private user-read-email playlist-modify-public";

function getRedirectUri() {
  return "https://dhulasiyamma.surge.sh/";
}

function getVerifierFromWindowName() {
  try {
    const parsed = JSON.parse(window.name || "{}");
    const verifier = parsed.spotify_pkce_verifier || null;
    if (verifier) {
      delete parsed.spotify_pkce_verifier;
      window.name = Object.keys(parsed).length ? JSON.stringify(parsed) : "";
    }
    return verifier;
  } catch {
    return null;
  }
}

function setVerifierInWindowName(verifier) {
  try {
    const parsed = JSON.parse(window.name || "{}");
    parsed.spotify_pkce_verifier = verifier;
    window.name = JSON.stringify(parsed);
  } catch {
    window.name = JSON.stringify({ spotify_pkce_verifier: verifier });
  }
}

function base64UrlEncode(arrayBuffer) {
  return btoa(String.fromCharCode(...new Uint8Array(arrayBuffer)))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
}

async function sha256(plain) {
  const encoder = new TextEncoder();
  const data = encoder.encode(plain);
  return await window.crypto.subtle.digest("SHA-256", data);
}

function generateCodeVerifier() {
  const array = new Uint8Array(64);
  window.crypto.getRandomValues(array);
  return base64UrlEncode(array);
}

async function generateCodeChallenge(verifier) {
  const hashed = await sha256(verifier);
  return base64UrlEncode(hashed);
}

const Spotify = {
  accessToken: "",
  authPromise: null,

  async exchangeCodeForToken(code, codeVerifier) {
    const verifier = codeVerifier || getVerifierFromWindowName();
    if (!verifier) {
      console.error(
        "PKCE verifier not found. origin=",
        window.location.origin,
        "redirectUri=",
        getRedirectUri(),
      );
      throw new Error("Missing PKCE code verifier.");
    }

    const body = new URLSearchParams({
      grant_type: "authorization_code",
      code,
      redirect_uri: getRedirectUri(),
      client_id: clientId,
      code_verifier: verifier,
    });

    const response = await fetch("https://accounts.spotify.com/api/token", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: body.toString(),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Spotify token exchange failed: ${error}`);
    }

    const jsonResponse = await response.json();
    this.accessToken = jsonResponse.access_token;
    return this.accessToken;
  },

  redirectToSpotify() {
    const verifier = generateCodeVerifier();
    setVerifierInWindowName(verifier);

    generateCodeChallenge(verifier).then((challenge) => {
      const authUrl =
        `https://accounts.spotify.com/authorize?client_id=${clientId}` +
        `&response_type=code` +
        `&redirect_uri=${encodeURIComponent(getRedirectUri())}` +
        `&code_challenge_method=S256` +
        `&code_challenge=${encodeURIComponent(challenge)}` +
        `&state=${encodeURIComponent(verifier)}` +
        `&scope=${encodeURIComponent(scopes)}`;
      console.log("Spotify authorize URL:", authUrl);
      window.location = authUrl;
    });
  },

  async getAccessToken() {
    if (this.accessToken) {
      return this.accessToken;
    }

    if (this.authPromise) {
      return this.authPromise;
    }

    const params = new URLSearchParams(window.location.search);
    const code = params.get("code");
    const error = params.get("error");

    if (error) {
      console.error("Spotify auth error:", error, params.toString());
      return "";
    }

    if (code) {
      this.authPromise = this.exchangeCodeForToken(code, params.get("state"));
      try {
        const token = await this.authPromise;
        window.history.replaceState(null, null, window.location.pathname);
        return token;
      } finally {
        this.authPromise = null;
      }
    }

    this.redirectToSpotify();
    return "";
  },

  async search(termOrObject) {
    const term =
      typeof termOrObject === "string"
        ? termOrObject
        : termOrObject?.term || "";

    const accessToken = await this.getAccessToken();
    if (!accessToken) {
      return [];
    }

    const response = await fetch(
      `https://api.spotify.com/v1/search?type=track&q=${encodeURIComponent(term)}`,
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
        },
      },
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.info(
        "Spotify search failed",
        response.status,
        response.statusText,
        errorText,
        { accessToken },
      );
      if (response.status === 401 || response.status === 403) {
        this.accessToken = "";
      }
      return [];
    }

    const jsonResponse = await response.json();
    if (!jsonResponse.tracks) {
      console.info(
        "Spotify search returned no tracks for term:",
        term,
        jsonResponse,
      );
      return [];
    }

    return jsonResponse.tracks.items.map((track) => ({
      id: track.id,
      name: track.name,
      artist: track.artists[0].name,
      album: track.album.name,
      uri: track.uri,
    }));
  },

  savePlaylist(playlistName, trackURIs) {
    if (!playlistName || !trackURIs.length) {
      return Promise.reject(
        new Error("Playlist name and track URIs are required."),
      );
    }
    //accessToken = this.accessToken;
    const accessToken = this.getAccessToken();
    if (!accessToken) {
      return [];
    }

    const headers = {
      Authorization: `Bearer ${accessToken}`,
      "Content-Type": "application/json",
    };
    const userId = "";
    return fetch("https://api.spotify.com/v1/me", { headers: headers })
      .then((response) => {
        if (!response.ok) {
          return Promise.reject(new Error("Failed to fetch user information."));
        }
        return response.json();
      })
      .then((userData) => {
        userId = userData.id;
        return fetch(`https://api.spotify.com/v1/users/${userId}/playlists`, {
          method: "POST",
          headers: headers,
          body: JSON.stringify({ name: playlistName }),
        });
      })
      .then((response) => {
        if (!response.ok) {
          return Promise.reject(new Error("Failed to create playlist."));
        }
        return response.json();
      })
      .then((playlistData) => {
        const playlistId = playlistData.id;
        return fetch(
          `https://api.spotify.com/v1/playlists/${playlistId}/tracks`,
          {
            method: "POST",
            headers: headers,
            body: JSON.stringify({ uris: trackURIs }),
          },
        );
      });
  },
};

export default Spotify;
