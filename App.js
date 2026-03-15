// src/App.js
import React, { useState, useRef } from "react";
import LandingPage from "./components/LandingPage";
import MenuCategory from "./components/MenuCategory";
import ContactForm from "./components/ContactForm";
import AdminPanel from "./components/AdminPanel";
import { menu as initialMenu } from "./data/menu";
import { LanguageContext } from "./context/LanguageContext";
import "./App.css";

function App() {
  const [showMenu, setShowMenu] = useState(false);
  const [menuData, setMenuData] = useState(initialMenu);
  const [language, setLanguage] = useState("mr");
  const menuRef = useRef(null);

  const handleViewMenu = () => {
    setShowMenu(true);
    setTimeout(() => menuRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === "mr" ? "en" : "mr"));
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage }}>
      <div className="App">
        {!showMenu && <LandingPage onViewMenu={handleViewMenu} />}

        {showMenu && (
          <>
            <header ref={menuRef}>
              <h1>{language === "mr" ? "????????? ????" : "Joneshwari Misal"}</h1>
              <p>{language === "mr" ? "??????? ????? ?????? ????..!" : "Authentic Village Misal Experience!"}</p>
              <button className="lang-toggle" onClick={toggleLanguage}>
                {language === "mr" ? "English" : "?????"}
              </button>
            </header>
            <main>
              {menuData.map((section, idx) => (
                <MenuCategory key={idx} section={section} />
              ))}
              <ContactForm />
            </main>
            <AdminPanel menuData={menuData} setMenuData={setMenuData} />
            <footer>
              <p>{language === "mr" ? "??????: +91 12345 67890 | ?????: ??????, ??????????" : "Contact: +91 12345 67890 | Address: Village, Maharashtra"}</p>
            </footer>
          </>
        )}
      </div>
    </LanguageContext.Provider>
  );
}

export default App;