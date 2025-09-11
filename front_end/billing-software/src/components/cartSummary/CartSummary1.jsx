import './cartSummary.css';
import  ReceiptPopup from'../receipt/ReceiptPopup';
import AppConstants from "../../util/constant"
import { AppContext } from "../../context/AppContext";
import { useContext, useState, useEffect } from "react";
import toast from "react-hot-toast";
import {deleteOrder , createOrder} from "../../service/OrderService"
import {createRazorpayOrder, verifyPayment} from  "../../service/PaymentService"

const CartSummary = ({ customerName, mobileNumber, setCustomerName, setMobileNumber }) => {
    
  const { cartItems , clearCart } = useContext(AppContext);
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);
  const [showPopup, setShowPopup] = useState(false);

    const totalAmount = cartItems.reduce((total, item) => total + item.price * item.quantity, 0);

    const tax = totalAmount * 0.01;

    const grandTotal = totalAmount + tax;

  const clearAll = () => {
    setCustomerName("");
    setMobileNumber("");
    clearCart();
  }

  const placeOrder = () => {
    setShowPopup(true);
    clearCart();
  }

  const handlePrintReceipt = () => {
    window.print();
  }
  
  const loadRazorpayScript = ()=> {
  return new Promise((resolve) => {
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
  }
  
  const deleteOrderOnFailure = async (orderId) => {
    try {
      await deleteOrder(orderId);

    } catch (e) {
      console.error(e);
      toast.error("Something went wrong");
    }
  }

  
const completePayment = async (paymentMode)=> {
  if (!customerName || !mobileNumber) {
    toast.error("Please enter customer details");
    return;
  }

  if (cartItems.length === 0) {
    toast.error("Your cart is empty");
    return;
  }

  const orderData = {
      customerName,
      phoneNumber: mobileNumber,
      cartItems,
      subtotal: totalAmount,
      tax,
      grandTotal,
      paymentMethod: paymentMode.toUpperCase()
  }
  
  setIsProcessing(true);

  try {

    const response = await createOrder(orderData);
    const savedData = response.data;
    if (response.status == 201 && paymentMode == "CASH") {
      toast.success("Cash Received");
      setOrderDetails(response.data);
      
    }
    else if (response.status === 201 && paymentMode == "UPI") {
      const razorpayLoadaed = await loadRazorpayScript();
      if (!razorpayLoadaed) {
        toast.error('unable to delete razorpay')
        await deleteOrderOnFailure(savedData.orderId);
        return;
      }

      const razorpayResponse = await createRazorpayOrder({ amount: grandTotal, currency: 'INR' })
      const options = {
        key: "rzp_test_REN2TpM7oyAMI0",
        amount: razorpayResponse.data.amount,
        currency: razorpayResponse.data.currency,
        order_id: razorpayResponse.data.id,
        name: "My Reatiler Shop",
        description: " Order payment",
        handler: async function (response) {
            await  verifyPaymentHandler(response, savedData);
        },
        prefill: {
          name: customerName,
          contact:mobileNumber
        },
        theme: {
         color: "#3399CC"
        },
        modal: {
          ondismiss: async () => {
            await deleteOrderOnFailure(savedData.orderId);
            toast.error("Payment cancelled")
          }
        },
      }
      const rzp = new window.Razorpay(options);
      rzp.on("payment failed", async (response) => {
        deleteOrderOnFailure(savedData.orderId);
        toast.error("payment failed");
        console.error(response.error.description);
      })
      rzp.open()
    }
  }
  catch (error) {
    console.error(error);
    toast.error("payment processing failed")
    
  }
  finally {
    setIsProcessing(false);
  }
};


const verifyPaymentHandler = async (response, savedOrder) => {
  const paymentData = {
    razorpayOrderId: response.razorpay_order_id,
    razorpayPaymentId: response.razorpay_payment_id,
    razorpaySignature: response.razorpay_signature,
    orderId: savedOrder.orderId
  };

  try {
    const paymentResponse = await verifyPayment(paymentData);
    if (paymentResponse.status == 200) {
      toast.success("Payment successful");
      setOrderDetails({
        ...savedOrder,
        paymentDetails: {
            razorpayOrderId: response.razorpay_order_id,
          razorpayPaymentId: response.razorpay_payment_id,
         razorpaySignature: response.razorpay_signature,
         orderId: savedOrder.orderId
        }
      })
    }
    else {
      toast.error("payment processing failed");
    }

  } catch (error) {
    console.error(error);
    toast.error("payment  failed");

  }
};


    return (
        <div className="mt-1">
  <div className="cart-summary-details">
    <div className="d-flex justify-content-between mb-1">
      <span className="text-light">Item: </span>
      <span className="text-light">{totalAmount.toFixed(2)}</span>
    </div>
    <div className="d-flex justify-content-between mb-1">
      <span className="text-light">Tax (1%):</span>
      <span className="text-light">{tax.toFixed(2)}</span>
    </div>
    <div className="d-flex justify-content-between mb-1">
      <span className="text-light">Total:</span>
      <span className="text-light">{grandTotal.toFixed(2)}</span>
    </div>
            </div>
            <div className="d-flex gap-3">
                <button className="btn btn-success flex-grow-1"
                  onClick={ ()=>completePayment("CASH")} disabled={isProcessing}>
                   {isProcessing? "Processing" : "CASH"}
                </button>
                 <button className="btn btn-primary flex-grow-1"
                   onClick={() => completePayment("UPI")} disabled={isProcessing}>
                    {isProcessing? "Processing" : "UPI"}
                </button>
                
            </div>
            <div className="d-flex gap-3 mt-1">
              <button className="btn btn-warning flex-grow-1"
                onClick={placeOrder}
                 disabled={isProcessing || !orderDetails}
                >Place Order </button>
             </div>
            {
            showPopup && (
            <ReceiptPopup
              orderDetails={{
                ...orderDetails,
                razorpayOrderId: orderDetails?.paymentDetails?.razorpayOrderId,
                razorpayPaymentId: orderDetails?.paymentDetails?.razorpayPaymentId
              }}
              onClose={() => {
                setShowPopup(false)
                clearAll()
                 setOrderDetails(null); 
              }}
              onPrint={handlePrintReceipt}
            />
               )
      }
          
      </div>
     

    )
}

export default CartSummary;