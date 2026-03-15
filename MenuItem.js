// MenuItem.js
import React, { useContext } from "react";
import { LanguageContext } from "../context/LanguageContext";

const MenuItem = ({ item }) => {
  const { language } = useContext(LanguageContext);
  return (
    <div className="menu-item">
      {item.image && <img src={item.image} alt={item.name[language]} />}
      <div className="menu-text">
        <h4>
          {item.name[language]} <span className="price">{item.price}</span>
        </h4>
        {item.description && <p>{item.description[language]}</p>}
      </div>
    </div>
  );
};

export default MenuItem;