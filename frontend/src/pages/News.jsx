import { useState, useEffect } from "react";

function News() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://typicode.com")
      .then((res) => res.json())
      .then((data) => {
        setArticles(data);
        setLoading(false);
      });
  }, []);

  return (
    <main className="max-w-5xl mx-auto p-8 space-y-6">
      <h2 className="text-2xl font-bold text-blue-900">Judicial Updates & Articles</h2>
      {loading ? (
        <p>Loading articles...</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {articles.map((item) => (
            <div key={item.id} className="bg-white p-4 rounded border border-t-4 border-t-yellow-500">
              <h3 className="font-bold text-lg text-blue-900 mb-2">{item.title}</h3>
              <p className="text-xs text-gray-600">{item.body}</p>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default News;
