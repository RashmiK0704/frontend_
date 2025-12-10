import React, { useState } from "react";
import axios from "axios";
import "../admin/Admin.css";

const AddClient = () => {
  const [client, setClient] = useState({
    name: "",
    description: "",
    designation: ""
  });

  const [image, setImage] = useState(null); 

  const handleChange = (e) => {
    setClient({
      ...client,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    const formData = new FormData();
    formData.append("name", client.name);
    formData.append("description", client.description);
    formData.append("designation", client.designation);
    formData.append("image", image); 

    try {
      await axios.post("http://localhost:5000/api/clients/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Client added successfully!");

      
      setClient({
        name: "",
        description: "",
        designation: ""
      });
      setImage(null);
    } catch (error) {
      alert("Error while adding client!");
      console.log(error);
    }
  };

  return (
    <div className="admin-form-container">
      <h2 className="form-title">Add New Client</h2>

      <form className="admin-form" onSubmit={handleSubmit}>
        
        
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />

        <input
          type="text"
          name="name"
          placeholder="Client Name"
          value={client.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Client Description"
          value={client.description}
          onChange={handleChange}
          required
        ></textarea>

        <input
          type="text"
          name="designation"
          placeholder="Designation (e.g., CEO, Developer)"
          value={client.designation}
          onChange={handleChange}
          required
        />

        <button type="submit" className="admin-btn">Add Client</button>
      </form>
    </div>
  );
};

export default AddClient;
