import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Clients.css";

const Clients = () => {
  const [clients, setClients] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/clients/all")
      .then((res) => setClients(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <section className="clients-section">
      <h2 className="section-title">Happy Clients</h2>

      <div className="clients-grid">
        {clients.map((client) => (
          <div className="client-card" key={client._id}>
            <img src={client.image} alt={client.name} className="client-img" />

            <p className="client-desc">"{client.description}"</p>

            <h3>{client.name}</h3>
            <span className="client-designation">{client.designation}</span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Clients;
