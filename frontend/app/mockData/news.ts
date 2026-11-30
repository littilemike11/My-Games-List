export type NewsSource = {
  name: string;
  url: string;
};
export const newsSources: NewsSource[] = [
  {
    name: "IGN",
    url: "https://www.ign.com/rss/articles/feed?tags=games",
  },
  {
    name: "GameSpot",
    url: "https://www.gamespot.com/feeds/game-news/",
  },
  {
    name: "Polygon",
    url: "https://www.polygon.com/feed/gaming/",
  },
  {
    name: "PC Gamer",
    url: "https://www.pcgamer.com/feeds.xml",
  },
];

export type Article = {
  title: string;
  link: string;
  pubDate: string;
  contentSnippet?: string;
  author?: string;
  image?: string;
  guid: string;
  source: string;
};
