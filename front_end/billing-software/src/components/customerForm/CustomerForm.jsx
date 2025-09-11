import { useState } from "react";
import "./customerForm.css";

const CustomerForm = ({customerName,mobileNumber,setMobileNumber,setCustomerName}) => {
  
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Customer Name:", customerName);
    console.log("Mobile Number:", mobileNumber);
  };

  return (
    <form className="p-3" onSubmit={handleSubmit}>
      <div className="mb-3">
        <div className="d-flex align-items-center gap-2">
          <label htmlFor="customerName" className="col-4">
            Customer Name
          </label>
          <input
            type="text"
            className="form-control form-control-sm"
            id="customerName"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
          />
        </div>
      </div>

      <div className="mb-3">
        <div className="d-flex align-items-center gap-2">
          <label htmlFor="mobileNumber" className="col-4">
            Mobile Number
          </label>
          <input
            type="text"
            className="form-control form-control-sm"
            id="mobileNumber"
            value={mobileNumber}
            onChange={(e) => setMobileNumber(e.target.value)}
          />
        </div>
      </div>
    </form>
  );
};

export default CustomerForm;
