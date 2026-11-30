import type { Metadata } from "next";
import { NewsSource, newsSources, Article } from "../mockData/news";

export const metadata: Metadata = {
  title: "Gaming News",
  description: "Keep up with the latest gaming news in accordance with Google",
};
import Parser from "rss-parser";

export const revalidate = 3600; // revalidate at most every hour

function createNewsParser() {
  return new Parser({
    customFields: {
      item: [
        ["media:content", "media:content", { keepArray: true }],
        ["media:thumbnail", "media:thumbnail", { keepArray: true }],
        ["content:encoded", "content:encoded"],
      ],
    },
  });
}
const parser = createNewsParser();

const getDate = (articleDate: string): string => {
  const date = new Date(articleDate);

  return date.toLocaleString("en-US", {
    dateStyle: "medium",
  });
};

function getArticleImage(item: any): string | null {
  const mediaContent = item["media:content"];
  const mediaThumbnail = item["media:thumbnail"];

  return (
    item.enclosure?.url ??
    mediaContent?.[0]?.$?.url ??
    mediaThumbnail?.[0]?.$?.url ??
    null
  );
}

async function fetchSource(source: NewsSource): Promise<Article[]> {
  try {
    const feed = await parser.parseURL(source.url);
    console.log(feed);

    return feed.items
      .filter((item) => item.title && item.link)
      .map((item) => ({
        title: item.title ?? "",
        link: item.link ?? "",
        pubDate: item.pubDate ? getDate(item.pubDate) : "",
        contentSnippet: item.contentSnippet,
        author: item.creator,
        image: getArticleImage(item) ?? "",
        guid: item.guid ?? "",
        source: source.name,
      }));
  } catch (error) {
    console.error(`Failed to fetch ${source.name}:`, error);
    return [];
  }
}

export async function fetchGamingNews(): Promise<Article[]> {
  // Fetch all publications simultaneously
  const results = await Promise.all(
    newsSources.map((source) => fetchSource(source)),
  );

  const articles = results.flat();

  // Remove duplicate URLs
  const uniqueArticles = Array.from(
    new Map(articles.map((article) => [article.link, article])).values(),
  );

  // Newest articles first
  return uniqueArticles.sort((a, b) => {
    const dateA = Date.parse(a.pubDate);
    const dateB = Date.parse(b.pubDate);

    return (
      (Number.isNaN(dateB) ? 0 : dateB) - (Number.isNaN(dateA) ? 0 : dateA)
    );
  });
}
export default async function NewsFeed() {
  const articles = await fetchGamingNews();
  console.log(articles);

  return (
    <section className="my-10">
      <h2 className="text-2xl font-bold mb-4">Gaming News - </h2>
      <p className="mb-4 text-sm text-base-content/70">
        Courtesy of{" "}
        <a
          href="https://www.ign.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="link link-hover"
        >
          IGN
        </a>
        {", "}
        <a
          href="https://www.polygon.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="link link-hover"
        >
          Polygon
        </a>
        {", "}
        <a
          href="https://www.gamespot.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="link link-hover"
        >
          GameSpot
        </a>
        {" & "}
        <a
          href="https://www.pcgamer.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="link link-hover"
        >
          PC Gamer
        </a>
      </p>{" "}
      <ul className="space-y-5">
        {articles.map((article, i) => (
          // <li key={i} className="mb-3">
          //   <a
          //     href={article.link}
          //     target="_blank"
          //     rel="noopener noreferrer"
          //     className="link hover:underline"
          //   >
          //     {article.title}
          //   </a>
          //   <p className="text-sm text-gray-500">{article.pubDate}</p>
          // </li>

          <article
            key={article.guid}
            className="card md:card-side bg-base-100 shadow-sm h-full overflow-hidden"
          >
            {/* Logo */}
            <figure className="h-40 sm:h-48 bg-base-200">
              {article.image ? (
                <img
                  src={article.image}
                  alt={`${article.title} article thumbnail`}
                  className="w-full h-full object-contain p-4"
                />
              ) : (
                <div className="flex items-center justify-center w-full h-full">
                  <span className="opacity-70">No article image</span>
                </div>
              )}
            </figure>

            {/* Content */}
            <div className="card-body flex flex-1 flex-col">
              <a
                href={article.link}
                target="_blank"
                rel="noopener noreferrer"
                // className="link hover:underline"
              >
                <h3 className="text-base font-bold leading-tight text-primary sm:text-lg line-clamp-2 link link-hover decoration-primary line-clamp-2">
                  {article.title}
                </h3>
              </a>
              {/* <Paragraph
                text={article.contentSnippet || "No description available."}
                isPost={false}
              /> */}
              <p className="text-sm line-clamp-4">{article.contentSnippet}</p>

              {/* Date */}
              <div className="mt-1 flex flex-wrap items-center gap-x-2 text-sm opacity-80">
                {article.author && (
                  <div className="flex gap-x-2">
                    <p> {article.author}</p>
                    <span>·</span>
                    <p>{article.source}</p>
                    <span>·</span>
                  </div>
                )}
                <time>{article.pubDate}</time>
              </div>
            </div>
          </article>
        ))}
      </ul>
    </section>
  );
}
