// src/components/AdminPanel.js
import React, { useState, useEffect } from "react";

const AdminPanel = ({ menuData, setMenuData }) => {
  const [menu, setMenu] = useState([]);

  useEffect(() => {
    // Load from localStorage if exists
    const storedMenu = localStorage.getItem("hotelMenu");
    if (storedMenu) setMenu(JSON.parse(storedMenu));
    else setMenu(menuData);
  }, [menuData]);

  const handleChange = (categoryIdx, itemIdx, field, value) => {
    const updatedMenu = [...menu];
    updatedMenu[categoryIdx].items[itemIdx][field] = value;
    setMenu(updatedMenu);
  };

  const handleSave = () => {
    setMenuData(menu);
    localStorage.setItem("hotelMenu", JSON.stringify(menu));
    alert("Menu updated successfully!");
  };

  return (
    <div style={{ padding: "20px", background: "#f8f1e4" }}>
      <h2>Admin Panel – Live Menu Editor</h2>
      {menu.map((cat, cIdx) => (
        <div key={cIdx} style={{ marginBottom: "20px" }}>
          <h3>Category: {cat.category.mr} / {cat.category.en}</h3>
          {cat.items.map((item, iIdx) => (
            <div key={iIdx} style={{ marginBottom: "10px", padding: "10px", border: "1px solid #ccc" }}>
              <input
                type="text"
                value={item.name.mr}
                onChange={(e) => handleChange(cIdx, iIdx, "name", { ...item.name, mr: e.target.value })}
                placeholder="Marathi Name"
                style={{ marginRight: "10px" }}
              />
              <input
                type="text"
                value={item.name.en}
                onChange={(e) => handleChange(cIdx, iIdx, "name", { ...item.name, en: e.target.value })}
                placeholder="English Name"
                style={{ marginRight: "10px" }}
              />
              <input
                type="text"
                value={item.description?.mr || ""}
                onChange={(e) =>
                  handleChange(cIdx, iIdx, "description", { ...item.description, mr: e.target.value })
                }
                placeholder="Marathi Description"
                style={{ marginRight: "10px" }}
              />
              <input
                type="text"
                value={item.description?.en || ""}
                onChange={(e) =>
                  handleChange(cIdx, iIdx, "description", { ...item.description, en: e.target.value })
                }
                placeholder="English Description"
                style={{ marginRight: "10px" }}
              />
              <input
                type="text"
                value={item.price}
                onChange={(e) => handleChange(cIdx, iIdx, "price", e.target.value)}
                placeholder="Price"
              />
            </div>
          ))}
        </div>
      ))}
      <button onClick={handleSave} style={{ padding: "10px 20px", background: "#d62828", color: "#fff", border: "none", borderRadius: "6px", cursor: "pointer" }}>
        Save Changes
      </button>
    </div>
  );
};

export default AdminPanel;