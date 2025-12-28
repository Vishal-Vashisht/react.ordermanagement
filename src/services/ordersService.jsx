import { apiCall } from "../api/apiClient";

// Fetch paginated orders
export const fetchOrders = async (page = 1, page_size = 5) => {
  try {
    const response = await apiCall("orders/v1/orders/", {
      method: "GET",
      params: { page, page_size },
    });
    return response; // { totalPages, data }
  } catch (err) {
    console.error("Failed to fetch orders:", err);
    throw err;
  }
};

// Create a new order
export const createOrder = async (orderData) => {
  try {
    const response = await apiCall("orders/v1/orders/", {
      method: "POST",
      body: orderData,
    });
    return response;
  } catch (err) {
    console.error("Failed to create order:", err);
    throw err;
  }
};

export const fetchAggregatedOrders = async (groupByDate = true, page = 1, pageSize = 5) => {
  try {
    const response = await apiCall("orders/v1/orders/aggregate/", {
      method: "GET",
      params: { group_by_date: groupByDate, page, page_size: pageSize },
    });
    return response;
  } catch (err) {
    console.error("Failed to fetch aggregated orders:", err);
    throw err;
  }
};

