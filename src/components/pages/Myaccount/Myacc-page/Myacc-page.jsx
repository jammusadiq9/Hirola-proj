import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Myacc-page.css";

const Myaccount = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const navigate = useNavigate();

  // ✅ FORM STATE (Backend Ready)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://localhost:5000/api/update-account",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(formData),
        }
      );

      const data = await response.json();
      alert(data.message);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  const ordersData = [
    {
      order: "#5364",
      date: "Mar 27, 2022",
      status: "On Hold",
      total: "£162.00 for 2 items",
    },
    {
      order: "#5356",
      date: "Mar 27, 2022",
      status: "On Hold",
      total: "£162.00 for 2 items",
    },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return (
          <>
            <p>
              <strong>Hello Edwin Adams</strong> (not Edwin Adams? Sign out)
            </p>
            <p>
              From your account dashboard you can view your recent orders,
              manage your shipping and billing addresses and edit your
              password and account details.
            </p>
          </>
        );

      case "orders":
        return (
          <div className="orders-table">
            <h3>MY ORDERS</h3>
            <table>
              <thead>
                <tr>
                  <th>ORDER</th>
                  <th>DATE</th>
                  <th>STATUS</th>
                  <th>TOTAL</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {ordersData.map((order, idx) => (
                  <tr key={idx}>
                    <td>{order.order}</td>
                    <td>{order.date}</td>
                    <td>{order.status}</td>
                    <td>{order.total}</td>
                    <td>
                      <button className="view-btn">VIEW</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );

      case "address":
        return (
          <div className="address-wrapper">
            <p className="address-note">
              The following addresses will be used on the checkout page by
              default.
            </p>

            <div className="address-boxes">
              <div className="address-card">
                <h3>BILLING ADDRESS</h3>
                <p>1234 Heaven Street, Beverly Hill</p>
                <p>United State of Lorem</p>
              </div>

              <div className="address-card">
                <h3>SHIPPING ADDRESS</h3>
                <p>1234 Heaven Street, Beverly Hill</p>
                <p>United State of Lorem</p>
              </div>
            </div>
          </div>
        );

      case "account":
        return (
          <form className="account-details-form" onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label>First Name*</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Last Name*</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                />
              </div>
            </div>

            <div className="form-group full">
              <label>Email*</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full">
              <label>Current Password</label>
              <input
                type="password"
                name="currentPassword"
                value={formData.currentPassword}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full">
              <label>New Password</label>
              <input
                type="password"
                name="newPassword"
                value={formData.newPassword}
                onChange={handleChange}
              />
            </div>

            <div className="form-group full">
              <label>Confirm New Password</label>
              <input
                type="password"
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
            </div>

            <button type="submit" className="save-btn">
              SAVE CHANGES
            </button>
          </form>
        );

      default:
        return null;
    }
  };

  return (
    <div className="account-wrapper">
      <div className="account-sidebar">
        <button
          className={activeTab === "dashboard" ? "active" : ""}
          onClick={() => setActiveTab("dashboard")}
        >
          DASHBOARD
        </button>

        <button
          className={activeTab === "orders" ? "active" : ""}
          onClick={() => setActiveTab("orders")}
        >
          ORDERS
        </button>

        <button
          className={activeTab === "address" ? "active" : ""}
          onClick={() => setActiveTab("address")}
        >
          ADDRESSES
        </button>

        <button
          className={activeTab === "account" ? "active" : ""}
          onClick={() => setActiveTab("account")}
        >
          ACCOUNT DETAILS
        </button>

        <button onClick={() => navigate("/logout")}>
          LOGOUT
        </button>
      </div>

      <div className="account-content">{renderContent()}</div>
    </div>
  );
};

export default Myaccount;