import React, { useState, useEffect } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import { CiMenuBurger } from "react-icons/ci";
import { MdOutlineShoppingCart } from "react-icons/md";

import salad from "../public/salad.png";
import res1 from "../public/restaurant1.png";
import res2 from "../public/restaurant2.png";
import res3 from "../public/restaurant3.png";
import res4 from "../public/restaurant4.png";
import map1 from "../public/Map.png";



const translations = {
  en: {
    login: "Log in",
    delivery: "Delivery",
    takeout: "Takeout",
    restaurants: "Restaurants",
    showAll: "show all",
    nearest: "Your nearest restaurants",
    address: "Enter delivery address",
    send: "send",
    about: "About us",
    help: "Get help",
    contact: "Contact us",
  },
  ru: {
    login: "Войти",
    delivery: "Доставка",
    takeout: "С собой",
    restaurants: "Рестораны",
    showAll: "показать все",
    nearest: "Ближайшие рестораны",
    address: "Введите адрес доставки",
    send: "отправить",
    about: "О нас",
    help: "Помощь",
    contact: "Контакты",
  },
  uz: {
    login: "Kirish",
    delivery: "Yetkazib berish",
    takeout: "Olib ketish",
    restaurants: "Restoranlar",
    showAll: "barchasini ko‘rish",
    nearest: "Eng yaqin restoranlar",
    address: "Manzilni kiriting",
    send: "yuborish",
    about: "Biz haqimizda",
    help: "Yordam",
    contact: "Aloqa",
  },
};


function Home() {
  const [lang, setLang] = useState("en");

const t = (key) => translations[lang][key];

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="app">
      <header className="header">
        <div className="logo">
          <Link to="/" style={{ textDecoration: "none", color: "inherit", fontSize: "25px" }}>
            yellowkitchen
          </Link>
        </div>

        <div 
        
        className="header-actions">

          <select
  value={lang}
  onChange={(e) => setLang(e.target.value)}
  style={{
    marginRight: 10,
    padding: "5px 8px",
    borderRadius: 6,
    cursor: "pointer",
  }}
>
  <option value="en">EN</option>
  <option value="ru">RU</option>
  <option value="uz">UZ</option>
</select>


          <Link style={{color: "#2f2f39", textDecoration: "none", fontSize: "25px"}} to="/login">{t("login")}</Link>


          <button
            onClick={() => setMenuOpen(!menuOpen)}
            style={{
              background: "none",
              border: "none",
              cursor: "pointer",
              fontSize: 24,
            }}
          >
            <CiMenuBurger style={{fontSize: "25px"}} />
          </button>
        </div>
      </header>

      <div
        style={{
          position: "fixed",
          top: 0,
          left: menuOpen ? 0 : "-250px",
          width: 250,
          height: "100%",
          backgroundColor: "#fff",
          boxShadow: "2px 0 5px rgba(0,0,0,0.3)",
          transition: "left 0.3s ease",
          padding: 20,
          zIndex: 1000,
        }}
      >
        <h3>Menu</h3>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li >
            <Link 
              to="/salads"
              style={{ textDecoration: "none", color: "#333" }}
              onClick={() => setMenuOpen(false)}
            >
              Salads
            </Link>
          </li>
          <li>
            <Link className="iink" 
              to="/hot"
              style={{ textDecoration: "none", color: "#333" }}
              onClick={() => setMenuOpen(false)}
            >
              Hot dishes
            </Link>
          </li>
          <li>
            {/* <Link
              to="/cart"
              style={{ textDecoration: "none", color: "#333" }}
              onClick={() => setMenuOpen(false)}
            >
              Cart
            </Link>
          </li>
          <li>
            <Link
              to="/login"
              style={{ textDecoration: "none", color: "#333" }}
              onClick={() => setMenuOpen(false)}
            >
              Login
            </Link> */}
          </li>
        </ul>
      </div>

      <section className="hero">
        <div className="hero-content">
          <h1>
            Your Food court <br /> at home
          </h1>
          <div className="hero-buttons">
            <button>{t("delivery")}</button>
            <button>{t("takeout")}</button>
          </div>
        </div>
        <img className="hero-image" src={salad} alt="salad" />
      </section>

      <section className="features">
        <div className="feature">
          <span className="dot" />
          Delivery in all paris in less than 30 minutes
        </div>
        <div className="feature">
          <span className="dot" />
          Free delivery from 29 euros
        </div>
        <div className="feature">
          <span className="dot" />
          Only fresh and French products
        </div>
        <div className="feature">
          <span className="dot" />
          Eco-friendly transport
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>{t("restaurants")}</h2>
          <span className="show-all">{t("showAll")}</span>
        </div>
        <div className="restaurants">
          {[res1, res2, res3, res4].map((res, i) => (
            <div key={i} className="restaurant-card">
              <img src={res} alt={`restaurant${i + 1}`} />
            </div>
          ))}
        </div>
      </section>

      <section className="nearest">
        <div>
          <h2>Your nearest restaurants</h2>
          <p>
            Each kitchen works with its own delivery area to deliver food to
            you as soon as possible
          </p>
        </div>
        <div className="nearest-form">
          <input placeholder={t("address")} />
          <button>{t("send")}</button>
        </div>
      </section>

      <section className="section">
        <div className="section-header">
          <h2>Specialities</h2>
          <span className="show-all">show all</span>
        </div>
        <div className="specialities">
          {[
            "Bagel",
            "Burger",
            "Chicken",
            "Fish",
            "Fish & Chips",
            "Salads",
            "Pizza",
            "Pasta",
          ].map((item) => (
            <div key={item} className="speciality">
              <div className="speciality-icon" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="stats">
        <div className="stat">
          <div className="stat-circle">1</div>
          <p>kitchen</p>
        </div>
        <div className="stat">
          <div className="stat-circle">11</div>
          <p>specialities</p>
        </div>
        <div className="stat">
          <div className="stat-circle">11</div>
          <p>restaurants</p>
        </div>
        <div className="stat">
          <div className="stat-circle">1</div>
          <p>transport costs</p>
        </div>
      </section>

      <div className="map">
        <img src={map1} alt="map" />
      </div>

      <footer className="footer">
        <div>
          <h3>yellowkitchen</h3>
        </div>
        <div>
          <h4>{t("about")}</h4>
          <ul>
            <li>Concept</li>
            <li>Franchise</li>
            <li>Business</li>
            <li>For investors</li>
          </ul>
        </div>
        <div>
          <h4>{t("help")}</h4>
          <ul>
            <li>Read FAQs</li>
            <li>Restaurants</li>
            <li>Specialities</li>
          </ul>
        </div>
        <div>
          <h4>{t("contact")}</h4>
          <p>
            69 avenue de la République
            <br />
            75011 Paris
          </p>
        </div>
      </footer>
    </div>
  );
}

function Login() {
  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [surname, setSurname] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();

    if (isRegister) {
      if (!name || !surname || !phone || !email || !password || !confirmPassword) {
        setMessage("Please fill all fields");
        return;
      }
      if (password !== confirmPassword) {
        setMessage("Passwords do not match");
        return;
      }
      setMessage(`Registered successfully: ${name} ${surname}, ${email}, ${phone}`);
    } else {
      if (!name || !surname || !phone || !email || !password) {
        setMessage("Please fill all fields");
        return;
      }
      setMessage(`Logged in successfully: ${name} ${surname}, ${email}, ${phone}`);
    }
  }

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        minHeight: "80vh",
        backgroundColor: "#f9f9f9",
        padding: "20px",
      }}
    >
      <div
        style={{
          width: 360,
          padding: 30,
          borderRadius: 10,
          boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
          backgroundColor: "#fff",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: 20 }}>
          {isRegister ? "Register" : "Login"}
        </h2>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 15 }}>
            <label>Name</label>
            <input type="text" value={name} onChange={e => setName(e.target.value)} required
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
            />
          </div>

          <div style={{ marginBottom: 15 }}>
            <label>Surname</label>
            <input type="text" value={surname} onChange={e => setSurname(e.target.value)} required
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
            />
          </div>

          <div style={{ marginBottom: 15 }}>
            <label>Phone Number</label>
            <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} required
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
            />
          </div>

          <div style={{ marginBottom: 15 }}>
            <label>Email</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} required
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
            />
          </div>

          <div style={{ marginBottom: 15 }}>
            <label>Password</label>
            <input type="password" value={password} onChange={e => setPassword(e.target.value)} required
              style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
            />
          </div>

          {isRegister && (
            <div style={{ marginBottom: 15 }}>
              <label>Confirm Password</label>
              <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required
                style={{ width: "100%", padding: 10, borderRadius: 6, border: "1px solid #ccc" }}
              />
            </div>
          )}

          <button
            type="submit"
            style={{
              width: "100%",
              padding: 12,
              borderRadius: 6,
              border: "none",
              backgroundColor: "#ff9900",
              color: "#fff",
              fontWeight: "bold",
              cursor: "pointer",
              marginBottom: 10,
            }}
          >
            {isRegister ? "Register" : "Login"}
          </button>
        </form>

        {message && <p style={{ color: "green", textAlign: "center", marginBottom: 10 }}>{message}</p>}

        <p style={{ textAlign: "center", marginBottom: 10 }}>
          {isRegister ? "Already have an account?" : "Don't have an account?"}{" "}
          <span
            onClick={() => { setIsRegister(!isRegister); setMessage(""); }}
            style={{ color: "blue", cursor: "pointer" }}
          >
            {isRegister ? "Login" : "Register"}
          </span>
        </p>

        <button
          onClick={() => navigate("/")}
          style={{
            width: "100%",
            padding: 10,
            borderRadius: 6,
            border: "1px solid #ccc",
            backgroundColor: "#fff",
            cursor: "pointer",
          }}
        >
          Back to Home
        </button>
      </div>
    </div>
  );
}

function Cart() {
  return <h1 style={{ padding: 40 }}>Your cart is empty</h1>;
}

function Menu() {
  return (
    <div style={{ padding: 40 }}>
      <h1>Menu</h1>
      <ul style={{ listStyle: "none" }}>
        <li><Link to="/salads" style={{ textDecoration: "none", color: "#f5b400" }}>Salads</Link></li>
        <li><Link to="/hot" style={{ textDecoration: "none", color: "#f5b400" }}>Hot dishes</Link></li>
      </ul>
    </div>
  );
}

function Salads() {
  const [salads, setSalads] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    fetch("https://ad283264b8d30892.mokky.dev/salad")
      .then((response) => {
        if (!response.ok) throw new Error(`Ошибка HTTP: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        setSalads(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 style={{ padding: 40 }}>Loading salads...</h2>;
  if (error) return <h2 style={{ padding: 40, color: "red" }}>Error: {error}</h2>;

  return (
    <div style={{ padding: 40 }}>
      <h1>Salads</h1>
      {salads.length === 0 ? (
        <p>No salads found</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          {salads.map((item, index) => (
            <div key={item.id ?? index} style={{
              width: 700,
              height: "400px",
              border: "1px solid #ccc",
              borderRadius: 10,
              overflow: "hidden",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}>
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: "700px", height: 300, objectFit: "cover" }}
                />
              )}
              <div style={{ padding: 10 }}>
                <h3 style={{ margin: "5px 0" }}>{item.name}</h3>
                {item.description && <p style={{ fontSize: 14, color: "#555" }}>{item.description}</p>}
                {item.price && <p style={{ fontWeight: "bold", marginTop: 5 }}>${item.price}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}



function Hot() {
  const [salads, setSalads] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  React.useEffect(() => {
    fetch("https://ad283264b8d30892.mokky.dev/hot")
      .then((response) => {
        if (!response.ok) throw new Error(`Ошибка HTTP: ${response.status}`);
        return response.json();
      })
      .then((data) => {
        setSalads(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Fetch error:", err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <h2 style={{ padding: 40 }}>Loading salads...</h2>;
  if (error) return <h2 style={{ padding: 40, color: "red" }}>Error: {error}</h2>;

  return (
    <div style={{ padding: 40 }}>
      <h1>Hot Dishes</h1>
      {salads.length === 0 ? (
        <p>No salads found</p>
      ) : (
        <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
          {salads.map((item, index) => (
            <div key={item.id ?? index} style={{
              width: 700,
              height: "400px",
              border: "1px solid #ccc",
              borderRadius: 10,
              overflow: "hidden",
              boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
            }}>
              {item.image && (
                <img
                  src={item.image}
                  alt={item.name}
                  style={{ width: "700px", height: 300, objectFit: "cover" }}
                />
              )}
              <div style={{ padding: 10 }}>
                <h3 style={{ margin: "5px 0" }}>{item.name}</h3>
                {item.description && <p style={{ fontSize: 14, color: "#555" }}>{item.description}</p>}
                {item.price && <p style={{ fontWeight: "bold", marginTop: 5 }}>${item.price}</p>}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/cart" element={<Cart />} />
      <Route path="/menu" element={<Menu />} />
      <Route path="/salads" element={<Salads />} />
      <Route path="/hot" element={<Hot />} />
    </Routes>
  );
}
