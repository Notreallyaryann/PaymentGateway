'use client'

import { useState } from "react";
export default function Paymentpage(){
    const [amount,setAmount]=useState("")


    const handlePayment=async()=>{
        if(!amount || amount<=0){
            alert("Enter Valid amount!")
        }


        const res=await fetch("/api/create-order",{
     method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ amount }),
        })
    const order = await res.json();

const options={

    key:process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
    amount:order.amount,
    currency: "INR",
    name:"Store",
 description: "User Payment",
      order_id: order.id,
      handler: function (response) {
        alert("Payment Successful");
        console.log(response);
      },

}
  const rzp = new window.Razorpay(options);
    rzp.open();
  };
 return (
  <div className="min-h-screen flex items-center justify-center ">
  <form
    onSubmit={(e) => {
      e.preventDefault();
      handlePayment();
    }}
    className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden"
  >
    {/* Header */}
    <div className="bg-indigo-600 p-6 text-center">
      <h2 className="text-2xl font-bold text-white">
        Payment Details
      </h2>
      <p className="text-indigo-100 text-sm mt-1">
        Secure checkout with Razorpay
      </p>
    </div>

    {/* Body */}
    <div className="p-8">
      <div className="mb-6">
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Amount (INR)
        </label>

        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-indigo-500 font-bold">
            ₹
          </span>

          <input
            type="number"
            placeholder="Enter amount"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            required
            className="w-full pl-8 pr-4 py-3 border-2 border-indigo-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-gray-800"
          />
        </div>
      </div>

      {/* Button */}
      <button
        type="submit"
        className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-lg font-semibold text-lg hover:from-indigo-700 hover:to-purple-700 transition-all duration-300 shadow-md"
      >
        Pay Now
      </button>

      <p className="text-xs text-gray-400 text-center mt-5">
        100% secure payments • Powered by Razorpay
      </p>
    </div>

    <script src="https://checkout.razorpay.com/v1/checkout.js"></script>
  </form>
</div>
 )
    }