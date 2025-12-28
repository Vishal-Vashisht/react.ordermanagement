import { useEffect, useState } from "react";
import OrdersTable from "../components/OrdersTable";
import { fetchAggregatedOrders } from "../services/ordersService";

export default function ViewOrders() {
  const [ordersData, setOrdersData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [count, setCount] = useState(0);
  const [nextUrl, setNextUrl] = useState(null);
  const [previousUrl, setPreviousUrl] = useState(null);
  const pageSize = 5;

  const loadOrders = async (url = null) => {
    setLoading(true);
    setError("");

    try {
      let res;
      if (url) {
        // If URL is provided, extract page number from it and use fetchAggregatedOrders
        const pageMatch = url.match(/page=(\d+)/);
        const page = pageMatch ? parseInt(pageMatch[1]) : 1;
        res = await fetchAggregatedOrders(true, page, pageSize);
      } else {
        res = await fetchAggregatedOrders(true, 1, pageSize);
      }
      setOrdersData(res.results || res.data || res);
      setCount(res.count || 0);
      setNextUrl(res.next || null);
      setPreviousUrl(res.previous || null);
    } catch (err) {
      setError("Failed to fetch orders. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handlePrev = () => {
    if (previousUrl) {
      loadOrders(previousUrl);
    }
  };

  const handleNext = () => {
    if (nextUrl) {
      loadOrders(nextUrl);
    }
  };

  if (loading) return (
    <div className="view-orders-page">
      <p className="loading-message">Loading orders...</p>
    </div>
  );
  
  if (error) return (
    <div className="view-orders-page">
      <p className="error-message">{error}</p>
    </div>
  );

  return (
    <div className="view-orders-page">
      <div className="view-orders-header">
        <h1>View Orders</h1>
        <p className="orders-subtitle">Manage and track all your orders in one place</p>
      </div>
      
      <OrdersTable data={ordersData} />

      <div className="orders-pagination">
        <button onClick={handlePrev} disabled={!previousUrl}>
          Previous
        </button>
        <span className="pagination-info">
          Showing orders • Total: <strong>{count}</strong> orders
        </span>
        <button onClick={handleNext} disabled={!nextUrl}>
          Next
        </button>
      </div>
    </div>
  );
}
