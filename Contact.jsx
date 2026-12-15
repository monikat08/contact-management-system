import React from "react";

function Contact(props) {
  return (
    <div className="card">

      <h3>{props.name}</h3>

      <p>Mobile: {props.mobile}</p>

      <p>Email: {props.email}</p>

      <button>Edit</button>

      <button>Delete</button>

    </div>
  );
}

export default Contact;
