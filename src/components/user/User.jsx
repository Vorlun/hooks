import "./User.scss";
import React, { useEffect, useState } from "react";

const User = () => {
  const [fname, setFname] = useState("");
  const [lname, setLname] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");
  const [email, setEmail] = useState("");

  const [users, setUsers] = useState(
    JSON.parse(localStorage.getItem("users")) || []
  );

  useEffect(
    () => localStorage.setItem("users", JSON.stringify(users)),
    [users]
  );

  const handleSubmit = (e) => {
    e.preventDefault();

    const newUser = {
      id: Date.now(),
      fname,
      lname,
      age,
      gender,
      email,
    };

    setUsers([...users, newUser]);

    setFname("");
    setLname("");
    setAge("");
    setGender("");
    setEmail("");
  };

  const handleDelete = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  return (
    <section className="user">
      <form onSubmit={handleSubmit} className="user-form">
        <h2 className="user-form__title">Add New User</h2>
        <input
          value={fname}
          onChange={(e) => setFname(e.target.value)}
          required
          type="text"
          placeholder="First Name"
        />
        <input
          value={lname}
          onChange={(e) => setLname(e.target.value)}
          required
          type="text"
          placeholder="Last Name"
        />
        <input
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
          type="number"
          placeholder="Age"
        />
        <select
          value={gender}
          onChange={(e) => setGender(e.target.value)}
          required
        >
          <option value="">Select Gender</option>
          <option value="Male">Male</option>
          <option value="Female">Female</option>
        </select>
        <input
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          type="email"
          placeholder="Email"
        />
        <button type="submit">Add User</button>
      </form>

      <div className="user-list">
        <h2 className="user-list__title">User List</h2>

        {users.length === 0 ? (
          <p>No users yet...</p>
        ) : (
          users.map((user) => (
            <div key={user.id} className={`user-card ${user.gender} `}>
              <div className="user-card__img">
                <p>{user.fname.charAt(0)}</p>
              </div>
              <div className="user-card__info">
                <h3>
                  {user.fname} {user.lname}
                </h3>
                <p>Age: {user.age}</p>
                <p>Gender: {user.gender}</p>
                <p>Email: {user.email}</p>
              </div>
              <button
                onClick={() => handleDelete(user.id)}
                className="user-card__delete"
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>
    </section>
  );
};

export default User;
