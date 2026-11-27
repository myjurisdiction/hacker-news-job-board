import { useState } from "react";
import { JobList } from "./JobList";

export default function App() {
  const [message, setMessage] = useState("Hello World!");

  return (
    <div>
      {message}
      <JobList />
    </div>
  );
}
