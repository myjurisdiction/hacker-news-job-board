import { useEffect, useState } from "react";

interface IJobItem {
  id: number;
  onLoadChunks: (value: boolean) => void;
}

type HackerNewsItem = {
  by: string;
  id: number;
  score: number;
  time: number; // Unix timestamp in seconds
  title: string;
  type: "job" | "story" | "comment" | "poll" | "pollopt";
  url?: string;
};

export const JobItem: React.FC<IJobItem> = ({ id, onLoadChunks }) => {
  const [dataItem, setDataItem] = useState<HackerNewsItem>();
  const [showUnderLine, setShowUnderLine] = useState(false);

  useEffect(() => {
    async function fetchDataItem() {
      try {
        onLoadChunks(true);
        const response = await fetch(
          `https://hacker-news.firebaseio.com/v0/item/${id}.json`,
        );

        const responseJson = await response.json();
        onLoadChunks(false);

        if (responseJson) {
          setDataItem(responseJson);
        }
      } catch (error) {
        console.log("something went wrong while fetching job item", error);
      }
    }

    fetchDataItem();
  }, [id]);

  const handeOnMouseEnter = () => {
    setShowUnderLine(true);
  };
  const handleOnMouseLeave = () => {
    setShowUnderLine(false);
  };

  if (!dataItem) {
    return null;
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 3,
        border: "1px solid grey",
        margin: "2px 0",
        padding: "8px 8px",
        width: "350px",
        borderRadius: "4px",
        background: "#00ffe94a",
      }}
    >
      {dataItem && (
        <>
          <a
            href={
              dataItem.url ??
              `https://news.ycombinator.com/item?id=${dataItem.id}`
            }
            style={{
              color: "black",
              fontWeight: 600,
              textDecoration: showUnderLine ? "underline" : "none",
            }}
            onMouseEnter={handeOnMouseEnter}
            onMouseLeave={handleOnMouseLeave}
            target="_blank"
            rel="noopener noreferrer"
          >
            {dataItem.title}
          </a>
          <div style={{ display: "flex", gap: 2 }}>
            <div>By : {dataItem?.by ?? ""}</div>
            <div>
              {dataItem?.time &&
                `, ${new Date(dataItem.time).toLocaleDateString()}`}
            </div>
            <div>
              {dataItem?.time &&
                `, ${new Date(dataItem.time).toLocaleTimeString()}`}
            </div>
          </div>
        </>
      )}
    </div>
  );
};
