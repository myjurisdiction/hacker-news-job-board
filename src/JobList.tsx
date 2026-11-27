import { useEffect, useState } from "react";
import { JobItem } from "./JobItem";

type DataType = Array<number>;

const JOB_LIST_URL = "https://hacker-news.firebaseio.com/v0/jobstories.json";

export const JobList = () => {
  const [data, setData] = useState<DataType>([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchData() {
      setIsLoading(true);
      try {
        const response = await fetch(JOB_LIST_URL, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        const responseJson = await response.json();
        setIsLoading(false);

        if (Array.isArray(responseJson) && responseJson.length) {
          setData(responseJson);
        }
      } catch (error) {
        console.error("Something went wrong !", error);
      }
    }

    fetchData();
  }, []);

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {isLoading && <h5>Loading...</h5>}
      {data.length &&
        data.slice(0, 6).map((id) => <JobItem id={id} key={id}></JobItem>)}
    </div>
  );
};
