import { useCallback, useEffect, useState } from "react";
import { JobItem } from "./JobItem";

type DataType = Array<number>;

const JOB_LIST_URL = "https://hacker-news.firebaseio.com/v0/jobstories.json";

const PAGE_SIZE = 6;

export const JobList = () => {
  const [data, setData] = useState<DataType>([]);
  const [dataIdChunks, setDataIdChunks] = useState<number[]>([]);
  const [page, setPage] = useState(0);
  const [isLoadingChunks, setIsLoadingChunks] = useState(false);

  const hideLoadMoreButton = data.length === dataIdChunks.length;

  useEffect(() => {
    async function fetchData() {
      try {
        const response = await fetch(JOB_LIST_URL, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const responseJson = await response.json();

        if (Array.isArray(responseJson) && responseJson.length) {
          setData(responseJson);
        }
      } catch (error) {
        console.error("Something went wrong !", error);
      }
    }

    fetchData();
  }, []);

  useEffect(() => {
    if (data.length) {
      const offSet = page * PAGE_SIZE;
      const limit = offSet + PAGE_SIZE;

      const dataChunk = data.slice(offSet, limit);
      setDataIdChunks((prev) => [...prev, ...dataChunk]);
    }
  }, [data, page]);

  const handleLoadingChunks = useCallback((value: boolean) => {
    setIsLoadingChunks(value);
  }, []);

  const handleOnClick = () => {
    setPage((prev) => prev + 1);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "flex-start",
        gap: 3,
      }}
    >
      {dataIdChunks.length ? (
        <>
          {dataIdChunks.map((id) => (
            <JobItem
              id={id}
              key={id}
              onLoadChunks={handleLoadingChunks}
            ></JobItem>
          ))}
          {!hideLoadMoreButton && (
            <button
              onClick={handleOnClick}
              disabled={isLoadingChunks}
              style={{
                background: "#ff6300",
                color: "#fff",
                padding: "4px",
                border: 0,
                borderRadius: "3px",
                width: 120,
                cursor: "pointer",
              }}
            >
              {isLoadingChunks ? "Loading..." : "Load more Jobs"}
            </button>
          )}
        </>
      ) : (
        <h1>Loading...</h1>
      )}
    </div>
  );
};
