import React, { useEffect, useState } from 'react';

const Show = () => {
  const [show, setShow] = useState([]);

  useEffect(() => {
    fetch('http://localhost:8080/api/v1/email/getall')
      .then(res => res.json())
      .then(result => {
        console.log(result);
        setShow(result.data); // FIXED ✔
      })
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <div className="overflow-x-auto">
        <table className="table table-zebra">
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>
            {show.length > 0 ? (
              show.map((item, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>{item.name}</td>
                  <td>{item.email}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="3" className="text-center text-gray-500">
                  Loading...
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Show;
