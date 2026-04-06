import React, { useState } from "react";

function Signup() {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    user_name: "",
    password: "",
    phone_num: "",
    gender: "",
    state: "",
    district: "",
    village: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSignup = async (e) => {
    e.preventDefault();


    if (!formData.first_name || !formData.email || !formData.password) {
      setMessage("Required fields missing ");
      return;
    }

    try {
      const response = await fetch("http://localhost:8000/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("Signup successful 🎉");


        setFormData({
          first_name: "",
          last_name: "",
          email: "",
          user_name: "",
          password: "",
          phone_num: "",
          gender: "",
          state: "",
          district: "",
          village: "",
        });
      } else {
        setMessage(data.detail || "Signup failed ");
      }
    } catch (error) {
      setMessage("Server error ");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Signup Form</h2>

      <form onSubmit={handleSignup}>
        <input name="first_name" placeholder="First Name" value={formData.first_name} onChange={handleChange} />
        <br /><br />

        <input name="last_name" placeholder="Last Name" value={formData.last_name} onChange={handleChange} />
        <br /><br />

        <input name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <br /><br />

        <input name="user_name" placeholder="Username" value={formData.user_name} onChange={handleChange} />
        <br /><br />

        <input name="password" type="password" placeholder="Password" value={formData.password} onChange={handleChange} />
        <br /><br />

        <input name="phone_num" placeholder="Phone Number" value={formData.phone_num} onChange={handleChange} />
        <br /><br />

        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="M">Male</option>
          <option value="F">Female</option>
        </select>
        <br /><br />

        <input name="state" placeholder="State" value={formData.state} onChange={handleChange} />
        <br /><br />

        <input name="district" placeholder="District" value={formData.district} onChange={handleChange} />
        <br /><br />

        <input name="village" placeholder="Village" value={formData.village} onChange={handleChange} />
        <br /><br />

        <button type="submit">Signup</button>
      </form>

      <p>{message}</p>
    </div>
  );
}

export default Signup;