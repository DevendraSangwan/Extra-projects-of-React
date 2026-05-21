import React, { useState } from "react";
import "./App.css";

const data = Array.from({ length: 50 }, (_, i) => `Item ${i + 1}`);

const App = () => {
  const [page, setPage] = useState(1);
  const itemsPerPage = 5;

  const totalPages = Math.ceil(data.length / itemsPerPage);

  const startIndex = (page - 1) * itemsPerPage;
  const currentItems = data.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div>
      <h1>📄 Pagination App</h1>

      <div className="container">
        {currentItems.map((item, index) => (
          <div key={index} className="item">
            {item}
          </div>
        ))}

        <div className="pagination">
          <button
            onClick={() => setPage(page - 1)}
            disabled={page === 1}
          >
            Previous
          </button>

          <span>Page {page} of {totalPages}</span>

          <button
            onClick={() => setPage(page + 1)}
            disabled={page === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;