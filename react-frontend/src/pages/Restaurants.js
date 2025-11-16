import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../styles/Restaurants.css";

export default function Restaurants() {
  const [list, setList] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5002/restaurants")
      .then((res) => {
        setList(res.data || []);
        setFiltered(res.data || []);
      })
      .catch((err) => {
        console.error("Restaurant API Error:", err);

        const dummy = [
          { id: 1, name: "Burger Point", cuisine: "Fast Food", image: "dummy1.jpg" },
          { id: 2, name: "Pizza Palace", cuisine: "Italian", image: "dummy2.jpg" },
          { id: 3, name: "Biryani House", cuisine: "Indian", image: "dummy3.jpg" },
        ];

        setList(dummy);
        setFiltered(dummy);
      })
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    const result = list.filter((r) =>
      r.name.toLowerCase().includes(search.toLowerCase())
    );
    setFiltered(result);
  }, [search, list]);

  return (
    <div className="restaurants-container">
      <h1 className="title">Restaurants</h1>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search for restaurants..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading ? (
        <p className="loading">Loading…</p>
      ) : (
        <div className="restaurant-grid">
          {filtered.map((r) => (
            <div className="restaurant-card" key={r.id}>
              <div
                className="restaurant-image"
                style={{
                  backgroundImage: `url(/assets/restaurants/${r.image})`,
                }}
              ></div>

              <div className="restaurant-info">
                <h3>{r.name}</h3>
                <p>{r.cuisine}</p>
                <button onClick={() => navigate(`/restaurants/${r.id}`)}>
                  View Menu
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
