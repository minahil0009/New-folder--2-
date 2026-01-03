import { useState, useEffect } from "react";
import { fetchItems, removeItem, getReorderAlerts } from "../api/api";
import { useNavigate } from "react-router-dom";
import "../styles/Products.css";

const DEFAULT_IMAGE_URL =
  "https://via.placeholder.com/150?text=No+Image";

const Items = () => {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState("all");
  const navigate = useNavigate();

  useEffect(() => {
    fetchItemsData();
  }, [filter]);

  const fetchItemsData = async () => {
    try {
      const response =
        filter === "reorder"
          ? await getReorderAlerts()
          : await fetchItems();
      setItems(response.data.items);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to remove this item?")) {
      try {
        await removeItem(id);
        fetchItemsData();
      } catch (error) {
        console.error("Error removing item:", error);
        alert("Failed to remove item");
      }
    }
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Warehouse Items</h1>
        <button
          className="btn btn-primary"
          onClick={() => navigate("/items/add")}
        >
          Add Item
        </button>
      </div>

      <div className="filter-bar">
        <button
          className={filter === "all" ? "active" : ""}
          onClick={() => setFilter("all")}
        >
          All Items
        </button>
        <button
          className={filter === "reorder" ? "active" : ""}
          onClick={() => setFilter("reorder")}
        >
          Needs Reorder
        </button>
      </div>

      {items.length === 0 ? (
        <div className="empty-state">
          <p>No items found in warehouse</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Image</th>
                <th>Item Name</th>
                <th>Department</th>
                <th>Vendor</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id}>
                  <td>
                    <img
                      src={item.imageUrl || DEFAULT_IMAGE_URL}
                      alt={item.itemName}
                      className="product-image"
                      onError={(e) => {
                        e.target.src = DEFAULT_IMAGE_URL;
                      }}
                    />
                  </td>
                  <td>{item.itemName}</td>
                  <td>{item.department?.departmentName || "N/A"}</td>
                  <td>{item.vendor?.companyName || "N/A"}</td>
                  <td>${item.sellingPrice.toFixed(2)}</td>
                  <td className={item.needsReorder ? "stock-low" : "stock-ok"}>
                    {item.stockQuantity}
                  </td>
                  <td>
                    {item.needsReorder ? (
                      <span className="badge badge-warning">Reorder</span>
                    ) : (
                      <span className="badge badge-success">Available</span>
                    )}
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-icon"
                        onClick={() =>
                          navigate(`/items/edit/${item._id}`)
                        }
                        title="Edit"
                      >
                        Edit
                      </button>
                      <button
                        className="btn-icon"
                        onClick={() =>
                          navigate(`/items/inventory/${item._id}`)
                        }
                        title="Manage Inventory"
                      >
                        Inventory
                      </button>
                      <button
                        className="btn-icon btn-danger"
                        onClick={() => handleDelete(item._id)}
                        title="Delete"
                      >
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Items;
