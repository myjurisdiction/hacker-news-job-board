import { useEffect, useState } from "react";

interface IJobItem {
  id: number;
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

export const JobItem: React.FC<IJobItem> = ({ id }) => {
  const [dataItem, setDataItem] = useState<HackerNewsItem>();

  useEffect(() => {
    async function fetchDataItem() {
      try {
        const response = await fetch(
          `https://hacker-news.firebaseio.com/v0/item/${id}.json`,
        );

        const responseJson = await response.json();

        /**
         * {
    "by": "OBrien_1107",
    "id": 50608390,
    "score": 1,
    "time": 1795417268,
    "title": "CollectWise (YC F24) Is Hiring",
    "type": "job",
    "url": "https://www.ycombinator.com/companies/collectwise/jobs/lgobCse-founding-customer-success-manager"
}
         */

        if (responseJson) {
          setDataItem(responseJson);
        }
      } catch (error) {
        console.log("something went wrong while fetching job item", error);
      }
    }

    fetchDataItem();
  }, [id]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <h5>{dataItem?.title}</h5>
      <div style={{ display: "flex", gap: 2 }}>
        <p>By : {dataItem?.by ?? ""}</p>
        {"."}
        <p>
          {dataItem?.time ? new Date(dataItem.time).toLocaleDateString() : ""}
        </p>
        {","}
        <p>
          {dataItem?.time ? new Date(dataItem.time).toLocaleTimeString() : ""}
        </p>
      </div>
    </div>
  );
};
