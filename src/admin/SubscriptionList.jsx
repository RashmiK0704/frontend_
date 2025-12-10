import React, { useEffect, useState } from "react";
import axios from "axios";
import "../admin/Admin.css";

const SubscriptionList = () => {
  const [subs, setSubs] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/subscriptions/all")
      .then((res) => setSubs(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="admin-form-container">
      <h2 className="form-title">Newsletter Subscriptions</h2>

      <table className="admin-table">
        <thead>
          <tr>
            <th>Email Address</th>
          </tr>
        </thead>

        <tbody>
          {subs.map((s) => (
            <tr key={s._id}>
              <td>{s.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SubscriptionList;
