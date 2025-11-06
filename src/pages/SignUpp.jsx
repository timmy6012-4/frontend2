import React, { useState } from "react";
import { Link } from "react-router-dom";

const SignUpp = () => {
    const [productName, setProductName]= useState("");
    const [productPrice, setProductPrice]= useState("");
    const [productDescription, setProductDescription]= useState("");
    const [productCategory, setProductCategory]= useState("");
    const [productImage, setProductImage]= useState("");
    const [allUsers, setAllUsers]= useState([]);
    const submitUser= ()=>{
        let userData ={
            productName,productPrice,productDescription,productCategory,productImage
        }
        let newAllUsers =[...allUsers, userData]
        setAllUsers(newAllUsers)
        console.log(newAllUsers);
        
    }
  return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-lg">
              <div className="card-header bg-primary text-white">
                <h1 className="h3 mb-0 text-center">Sign Upp here</h1>
              </div>
              <div className="card-body">
                <form>
                    <div className="mb-3">
                        <input 
                            type="text" 
                            className="form-control"
                            placeholder='Enter Your product name' 
                            onChange={(e) =>{setProductName(e.target.value)}} 
                        />
                    </div>
                    <div className="mb-3">
                        <input 
                            type="number" 
                            className="form-control"
                            placeholder='Enter Your product price' 
                            onChange={(e) =>{setProductPrice(e.target.value)}} 
                        />
                    </div>
                    <div className="mb-3">
                        <input 
                            type="text" 
                            className="form-control"
                            placeholder='Enter your product description' 
                            onChange={(e) =>{setProductDescription(e.target.value)}}
                        />
                    </div>
                    <div className="mb-3">
                        <input 
                            type="text" 
                            className="form-control"
                            placeholder='Enter your product category' 
                            onChange={(e) =>{setProductCategory(e.target.value)}} 
                        />
                    </div>
                    <div className="mb-3">
                        <input 
                            type="text"  
                            className="form-control"
                            placeholder='Enter Your product image' 
                            onChange={(e) =>{setProductImage(e.target.value)}}
                        />
                    </div>
                    <div className="d-grid">
                        <button 
                            type='button' 
                            className="btn btn-primary btn-lg"
                            onClick={submitUser}
                        >
                            Sign Upp
                        </button>
                    </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        
        <div className="row justify-content-center mt-4">
          <div className="col-md-8">
            {allUsers.map((user,index)=>(
                <div key={index} className="card mb-3 shadow">
                    <div className="card-header bg-success text-white">
                        <h2 className="h4 mb-0">Product {index + 1}</h2>
                    </div>
                    <div className="card-body">
                        <div className="row">
                            <div className="col-md-6">
                                <p><strong>Product Name:</strong> {user.productName}</p>
                                <p><strong>Price:</strong> ${user.productPrice}</p>
                                <p><strong>Category:</strong> {user.productCategory}</p>
                                <button className="bg-success">Edit</button>
                            </div>
                            <div className="col-md-6">
                                <p><strong>Description:</strong> {user.productDescription}</p>
                                <p><strong>Image URL:</strong> {user.productImage}</p>
                                <button className="bg-danger">DELETE</button>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
          </div>
        </div>
      </div>
  )
}

export default SignUpp