import React, { useContext, useState } from 'react'
import "./explore.css"
import { AppContext } from '../../context/AppContext'
import CartItems from '../../components/cartItem/CartItem'
import CustomerForm from '../../components/customerForm/CustomerForm'
import DisplayCategory from '../../components/displayCategory/DisplayCategory';
import DisplayItems from '../../components/displayItems/DisplayItems'
import CartSummary from '../../components/cartSummary/CartSummary1'
const Explore = () => {
    const { categories } = useContext(AppContext);
  const [selectedCategory, setSelectedCategory] = useState("");
    const [customerName, setCustomerName] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");

  return (
    <div className="explore-container text-light">
       <div className="left-column">
        <div className="first-row" style={{ overflow: 'auto' }}>
          <DisplayCategory
            categories={categories}
            selectedCategory={selectedCategory}
            setSelectedCategory={setSelectedCategory}
            
          />
        </div>
        <hr  className='horizontal-line'/>
        

          <div className="second-row" style={{overflow:'auto'}}>
               <DisplayItems  selectedCategory={selectedCategory}/>
              </div>
        </div>
      <div className="right-column d-flex flex-column">
            <div className="customer-form-container" style={{ height: '15%' }}>
          <CustomerForm customerName={customerName}
            mobileNumber={mobileNumber}
            setCustomerName={setCustomerName}
            setMobileNumber={setMobileNumber}
          />
           </div>
            <hr className="my-3 text-light" />
           <div className="card-items-container" style={{ height: '55%', overflowY: "auto" }}>
             <CartItems/>
           </div>
           <div className="cart-summary-container" style={{ height: '30%' }}>
          <CartSummary
            customerName={customerName}
            mobileNumber={mobileNumber}
            setCustomerName={setCustomerName}
            setMobileNumber={setMobileNumber}/>
           </div>
      </div>
   </div>
  )
}

export default Explore