import React from "react";
import * as XLSX from "xlsx";
import "../styles/orders-table.css";

export default function OrdersTable({ data }) {
  if (!data || data.length === 0) {
    return <p>No orders available.</p>;
  }

  const handleExport = (group) => {
    // Flatten data for export
    const exportData = group.orders.map((order) => ({
      "Order Number": order.order_number,
      "Verified on ETL": order.middelware_verified ? "Verified" : "Pending",
      "Verified on Shopware": order.shopware_verified ? "Verified" : "Pending",
      "Verified on Quivers": order.quivers_verified ? "Verified" : "Pending",
      "Payment Status": order.payment_details ? order.payment_details.charAt(0).toUpperCase() + order.payment_details.slice(1) : "Open",
    }));

    // Create worksheet
    const ws = XLSX.utils.json_to_sheet(exportData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Orders");

    // Generate file name with date
    XLSX.writeFile(wb, `Orders_${group.order_date}.xlsx`);
  };

  return (
    <div className="orders-container">
      {data.map((group) => (
        <div key={group.order_date} className="order-card">
          <div className="order-card-header">
            <div className="header-info">
              <span>Date: {group.order_date}</span>
              <span>{group.total_orders} Orders</span>
            </div>
            <button
              className="export-excel-btn"
              onClick={() => handleExport(group)}
            >
              Export to Excel
            </button>
          </div>

          <table className="orders-table">
            <thead>
              <tr>
                <th>Order Number</th>
                <th>Verified on ETL</th>
                <th>Verified on Shopware</th>
                <th>Verified on Quivers</th>
                <th>Payment Details</th>
              </tr>
            </thead>
            <tbody>
              {group.orders.map((order) => (
                <tr key={order.id}>
                  <td>{order.order_number}</td>
                  <td>
                    <span
                      className={
                        order.middelware_verified ? "status-badge success" : "status-badge error"
                      }
                    >
                      {order.middelware_verified ? "Verified" : "Pending"}
                    </span>
                  </td>
                  <td>
                    <span
                      className={
                        order.shopware_verified
                          ? "status-badge success"
                          : "status-badge error"
                      }
                    >
                      {order.shopware_verified ? "Verified" : "Pending"}
                    </span>
                  </td>
                  <td>
                    <span
                      className={
                        order.quivers_verified ? "status-badge success" : "status-badge error"
                      }
                    >
                      {order.quivers_verified ? "Verified" : "Pending"}
                    </span>
                  </td>
                  <td>
                    <span
                      className={`payment-badge ${order.payment_details === "paid"
                        ? "paid"
                        : order.payment_details === "cancelled"
                          ? "cancelled"
                          : "open"
                        }`}
                    >
                      {order.payment_details ? order.payment_details.charAt(0).toUpperCase() + order.payment_details.slice(1) : "Open"}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ))}
    </div>
  );
}
