import { useState } from "react";
import OrderForm from "../components/OrderForm";
import { createOrder } from "../services/ordersService";

export default function OrderPage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (data) => {
    try {
      setIsLoading(true);
      setError(null);
      // Transform formData to match backend API format
      const payload = {
        order_number: data.orderNumber,
        middelware_verified: data.verifiedOnETL,
        shopware_verified: data.verifiedOnShopware,
        quivers_verified: data.verifiedOnQuivers,
        payment_details: data.paymentStatus,
        order_create_date: data.date,
      };
      await createOrder(payload);
      // Show success message
      setSuccess(true);
      // Hide success message after 3 seconds
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      setError(err.message || "Failed to create order");
      console.error("Order creation failed:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">Order created successfully!</div>}
      <OrderForm onSubmit={handleSubmit} isLoading={isLoading} />
    </>
  );
}
