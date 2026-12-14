import React from "react";
import Contact from "./Comp/Contact";
import "./App.css";

function App() {
  return (
    <div className="container">

      <h1>Contact Management System</h1>

      <h2>Contact Registration Form</h2>
       <div className="input-field">
      <input type="text" placeholder="Enter Name" />
      <input type="text" placeholder="Enter Mobile Number" />
      <input type="email" placeholder="Enter Email" />
      </div>
      <button>Add Contact</button>

      <h2>Search Contact</h2>

      <input type="text" placeholder="Search by Name" />

      <h2>Contact Details</h2>

      <div className="contacts">

        <Contact name="Monika" mobile="9876543210" email="monika@gmail.com" />

        <Contact name="Kaviya" mobile="9876543211" email="kaviya@gmail.com" />

        <Contact name="Nandhini" mobile="9876543212" email="nandhini@gmail.com" />

      </div>

    </div>
  );
}

export default App;
