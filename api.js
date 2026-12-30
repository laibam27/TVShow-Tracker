// free TVMaze API helper (no key needed)
const TvApi = (function () {
  const BASE = "https://api.tvmaze.com";

  function stripHtml(text) {
    if (!text) return "";
    return text.replace(/<[^>]*>/g, "").trim();
  }

  async function searchShows(query) {
    const res = await fetch(`${BASE}/search/shows?q=${encodeURIComponent(query)}`);
    if (!res.ok) throw new Error("Search failed");
    const data = await res.json();
    return data.slice(0, 12).map((item) => {
      const show = item.show;
      const year = show.premiered ? Number(show.premiered.slice(0, 4)) : null;
      return {
        tvmazeId: show.id,
        title: show.name,
        year,
        genres: show.genres || [],
        network: (show.network && show.network.name) || (show.webChannel && show.webChannel.name) || "",
        poster: show.image ? (show.image.medium || show.image.original || "") : "",
        summary: stripHtml(show.summary)
      };
    });
  }

  return { searchShows };
})();
