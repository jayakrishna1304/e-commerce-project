import axios from "axios";
import { useEffect, useState } from "react";

function Admin() {
  const[data, setData]=useState<[]>([]);
  useEffect(()=>{
    axios.get("http://localhost:3000/products").then(
      (res)=>{
        setData(res.data)
      }
    ).catch((err)=>{
      alert("Something went wrong with Admin pannel!!"+{err})
    })
  },[])
  return (
    <div className="container py-5">
      <h1>Admin Dashboard</h1>

      <div className="row">

        <div className="col-md-4">
          <div className="card p-4 text-center">
            <h4>Products</h4>
            <h2>
              {data.length}
            </h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 text-center">
            <h4>Orders</h4>
            <h2>35</h2>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card p-4 text-center">
            <h4>Users</h4>
            <h2>50</h2>
          </div>
        </div>

      </div>
    </div>
  );
}

export default Admin;