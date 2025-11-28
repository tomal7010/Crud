import React, { useState } from 'react';
import Swal from 'sweetalert2';
import Show from './Show';

const Home = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleAdd = async () => {
    if (!name || !email) {
      Swal.fire({
        icon: 'warning',
        title: 'Missing Fields',
        text: 'Please enter both Name and Email!'
      });
      return;
    }

    try {
      const res = await fetch("http://localhost:8080/api/v1/email/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ name, email }),
      });

      const data = await res.json();
      console.log(data);

      if (data.success) {
        Swal.fire({
          icon: 'success',
          title: 'Success!',
          text: 'Email added successfully!',
          timer: 1500,
          showConfirmButton: false,
        });

        setName("");
        setEmail("");

        setTimeout(() => window.location.reload(), 1500);
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Failed!',
          text: data.message || 'Something went wrong.',
        });
      }

    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: 'error',
        title: 'Error!',
        text: 'Failed to add email.',
      });
    }
  };

  return (
    <div>

      <div className="flex justify-center items-center p-10">
        <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4 ">
          <legend className="fieldset-legend">Email List</legend>

          <label className="label">Email</label>
          <input
            type="email"
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <label className="label">Name</label>
          <input
            type="text"
            className="input"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <button className="btn btn-neutral mt-4" onClick={handleAdd}>
            Add
          </button>
        </fieldset>
      </div>

      <Show />
    </div>
  );
};

export default Home;
