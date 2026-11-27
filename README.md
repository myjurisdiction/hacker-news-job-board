# Hacker News Job Board

A job board application built with React and TypeScript as part of the [GreatFrontEnd](https://www.greatfrontend.com/) coding challenges.

The application fetches the latest job postings from the Hacker News API and displays them in a clean, user-friendly interface.

## Features

- Fetches the latest job postings from the Hacker News API.
- Displays job titles, posters, and posting dates.
- Provides links to original job postings.
- Loads additional job postings using a "Load More" button.
- Handles loading and error states.

## Tech Stack

- React
- TypeScript
- CSS
- Hacker News API

## API Integration

The application uses the public [Hacker News API](https://github.com/HackerNews/API).

**Fetch Job IDs**

```http
GET https://hacker-news.firebaseio.com/v0/jobstories.json
```

Returns an array of job posting IDs, ordered from newest to oldest.

**Fetch Job Details**

```http
GET https://hacker-news.firebaseio.com/v0/item/{id}.json
```

Returns details for a specific job posting, including:

- `id`: Unique identifier
- `by`: Username of the poster
- `title`: Job title
- `time`: Unix timestamp of the posting
- `url`: External job posting URL
- `type`: Type of item (`job`)

## Getting Started

Clone the repository:

```bash
git clone https://github.com/<your-username>/hacker-news-job-board.git
cd hacker-news-job-board
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

## Learning Objectives

This project focuses on practicing:

- Fetching and rendering data from REST APIs.
- Managing asynchronous operations in React.
- Handling loading and error states.
- Implementing incremental data loading.
- Working with TypeScript interfaces and API responses.
- Building reusable React components.

## Acknowledgements

- [GreatFrontEnd](https://www.greatfrontend.com/) — Frontend coding challenge.
- [Hacker News API](https://github.com/HackerNews/API) — Public API providing job posting data.
