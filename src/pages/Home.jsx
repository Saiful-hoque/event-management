// src/pages/Home.jsx
import { useEffect, useState } from "react";
import axios from "axios";
//import Card from "../components/Card";
//import Loading from "../components/Loading";

const Home = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios.get("https://api.publicapis.org/entries") // Example API
      .then(res => {
        setEvents(res.data.entries.slice(0, 10)); // Take first 10
        setLoading(false);
      })
      .catch(err => {
        setError("Failed to fetch events.");
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4">
      {events.map((event, index) => (
        <div key={index} className="border p-4 rounded shadow">
          <h2 className="text-xl font-bold mb-2">{event.API}</h2>
          <p className="mb-4">{event.Description}</p>
          <a href={event.Link} className="text-blue-500" target="_blank" rel="noopener noreferrer">Learn More</a>
        </div>  
      // <Card key={index} title={event.API} description={event.Description} link={`/events/${index}`} />
      ))}
    </div>
  );
};

export default Home;
