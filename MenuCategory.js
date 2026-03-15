// MenuCategory.js
import React, { useContext } from "react";
import MenuItem from "./MenuItem";
import { LanguageContext } from "../context/LanguageContext";

const MenuCategory = ({ section }) => {
  const { language } = useContext(LanguageContext);
  return (
    <section className="menu-category">
      <h2>{section.category[language]}</h2>
      {section.items.map((item, idx) => (
        <MenuItem key={idx} item={item} />
      ))}
    </section>
  );
};

export default MenuCategory;