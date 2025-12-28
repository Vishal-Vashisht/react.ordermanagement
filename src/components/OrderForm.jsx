import { useState } from "react";
import "../styles/order-form.css";

export default function OrderForm({ onSubmit, isLoading = false }) {
  const [formData, setFormData] = useState({
    orderNumber: "",
    verifiedOnETL: false,
    verifiedOnShopware: false,
    verifiedOnQuivers: false,
    paymentStatus: "open",
    date: "",
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(formData);
  };

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <div className="form-title">Order Verification</div>

      <div className="form-group">
        <label>Order Number</label>
        <input
          type="text"
          name="orderNumber"
          value={formData.orderNumber}
          onChange={handleChange}
          required
          disabled={isLoading}
        />
      </div>

      <div className="checkbox-group">
        <input
          type="checkbox"
          name="verifiedOnETL"
          checked={formData.verifiedOnETL}
          onChange={handleChange}
          disabled={isLoading}
        />
        <label>Verified on ETL</label>
      </div>

      <div className="checkbox-group">
        <input
          type="checkbox"
          name="verifiedOnShopware"
          checked={formData.verifiedOnShopware}
          onChange={handleChange}
          disabled={isLoading}
        />
        <label>Verified on Shopware</label>
      </div>

      <div className="checkbox-group">
        <input
          type="checkbox"
          name="verifiedOnQuivers"
          checked={formData.verifiedOnQuivers}
          onChange={handleChange}
          disabled={isLoading}
        />
        <label>Verified on Quivers</label>
      </div>

      <div className="form-group">
        <label>Payment Status</label>
        <select
          name="paymentStatus"
          value={formData.paymentStatus}
          onChange={handleChange}
          required
          disabled={isLoading}
        >
          <option value="paid">Paid</option>
          <option value="open">Open</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      <div className="form-group">
        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
          disabled={isLoading}
        />
      </div>

      <button className="submit-btn" type="submit" disabled={isLoading}>
        {isLoading ? "Submitting..." : "Submit"}
      </button>
    </form>
  );
}
