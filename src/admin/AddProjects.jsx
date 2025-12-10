import React, { useState } from "react";
import axios from "axios";
import "../admin/Admin.css";

const AddProject = () => {
  const [project, setProject] = useState({
    name: "",
    description: ""
  });

  const [image, setImage] = useState(null); 

  const handleChange = (e) => {
    setProject({
      ...project,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    
    const formData = new FormData();
    formData.append("name", project.name);
    formData.append("description", project.description);
    formData.append("image", image); 

    try {
      await axios.post("http://localhost:5000/api/projects/add", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      alert("Project added successfully!");

      setProject({
        name: "",
        description: ""
      });

      setImage(null);
    } catch (error) {
      alert("Error while adding project!");
      console.log(error);
    }
  };

  return (
    <div className="admin-form-container">
      <h2 className="form-title">Add New Project</h2>

      <form className="admin-form" onSubmit={handleSubmit}>

       
        <input
          type="file"
          name="image"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          required
        />

        <input
          type="text"
          name="name"
          placeholder="Project Name"
          value={project.name}
          onChange={handleChange}
          required
        />

        <textarea
          name="description"
          placeholder="Project Description"
          value={project.description}
          onChange={handleChange}
          required
        ></textarea>

        <button type="submit" className="admin-btn">
          Add Project
        </button>

      </form>
    </div>
  );
};

export default AddProject;
