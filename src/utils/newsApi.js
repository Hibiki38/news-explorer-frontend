const API_KEY = "8a35da4f4e394608b3202a8fb0053328";
const BASE_URL = "https://newsapi.org/v2/everything";

export function fetchNews(keyword) {
  const fromDate = new Date();
  fromDate.setDate(fromDate.getDate() - 7);

  const formattedDate = fromDate.toISOString().split("T")[0];

  const url = `${BASE_URL}?q=${keyword}&from=${formattedDate}&sortBy=publishedAt&pageSize=10&apiKey=${API_KEY}`;

  return fetch(url).then((res) => {
    if (!res.ok) {
      return Promise.reject(`Error: ${res.status}`);
    }
    return res.json();
  });
}
