import React from "react";

export default function Checkout() {
  const handleCheckout = async () => {
    try {
      const res = await fetch("/api/stripe/create-checkout-session", {
        method: "POST"
      });
      const { url } = await res.json();
      window.location.href = url;
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="p-6 bg-gray-950 text-white min-h-screen">
      <h1 className="text-3xl mb-4">💳 Checkout</h1>
      <button onClick={handleCheckout} className="bg-green-600 px-4 py-2">Pay with Stripe</button>
    </div>
  );
}
