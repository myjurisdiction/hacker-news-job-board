import { useState } from "react";
import { JobList } from "./JobList";

export default function App() {
  const [message, setMessage] = useState("Hacker News Jobs Board");

  return (
    <div>
      <h2 style={{ color: "#ff6300", fontWeight: 700 }}>{message}</h2>
      <JobList />
    </div>
  );
}
