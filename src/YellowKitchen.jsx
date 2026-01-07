import React from 'react'

function YellowKitchen() {
  return (
    <>
        <header className="header">
        <div className="logo">
          <Link to="/" style={{ textDecoration: "none", color: "inherit" }}>
            yellowkitchen
          </Link>
        </div>

        <div className="header-actions">
          <Link to="/login">Log in</Link>

          <Link to="/cart">
            <MdOutlineShoppingCart /> 0
          </Link>

          <Link to="/menu">
            <CiMenuBurger />
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h1>
            Your Food court <br /> at home
          </h1>
          <div className="hero-buttons">
            <button>Delivery</button>
            <button>Takeout</button>
          </div>
        </div>
        <img className="hero-image" src={salad} alt="salad" />
      </section>

      {/* FEATURES */}
      <section className="features">
        <div className="feature"><span className="dot" />Delivery in all paris in less than 30 minutes</div>
        <div className="feature"><span className="dot" />Free delivery from 29 euros</div>
        <div className="feature"><span className="dot" />Only fresh and French products</div>
        <div className="feature"><span className="dot" />Eco-friendly transport</div>
      </section>

      {/* RESTAURANTS */}
      <section className="section">
        <div className="section-header">
          <h2>Restaurants</h2>
          <span className="show-all">show all</span>
        </div>
        <div className="restaurants">
          <div className="restaurant-card"><img src={res1} /></div>
          <div className="restaurant-card"><img src={res2} /></div>
          <div className="restaurant-card"><img src={res3} /></div>
          <div className="restaurant-card"><img src={res4} /></div>
        </div>
      </section>

      {/* NEAREST */}
      <section className="nearest">
        <div>
          <h2>Your nearest restaurants</h2>
          <p>Each kitchen works with its own delivery area to deliver food to you as soon as possible</p>
        </div>
        <div className="nearest-form">
          <input placeholder="Enter delivery address" />
          <button>send</button>
        </div>
      </section>

      {/* SPECIALITIES */}
      <section className="section">
        <div className="section-header">
          <h2>Specialities</h2>
          <span className="show-all">show all</span>
        </div>
        <div className="specialities">
          {["Bagel", "Burger", "Chicken", "Fish", "Fish & Chips", "Salads", "Pizza", "Pasta"].map(
            (item) => (
              <div key={item} className="speciality">
                <div className="speciality-icon" />
                <span>{item}</span>
              </div>
            )
          )}
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat"><div className="stat-circle">1</div><p>kitchen</p></div>
        <div className="stat"><div className="stat-circle">11</div><p>specialities</p></div>
        <div className="stat"><div className="stat-circle">11</div><p>restaurants</p></div>
        <div className="stat"><div className="stat-circle">1</div><p>transport costs</p></div>
      </section>

      {/* MAP */}
      <div className="map">
        <img src={map1} alt="map" />
      </div>

      {/* FOOTER */}
      <footer className="footer">
        <div><h3>yellowkitchen</h3></div>
        <div>
          <h4>About us</h4>
          <ul>
            <li>Concept</li>
            <li>Franchise</li>
            <li>Business</li>
            <li>For investors</li>
          </ul>
        </div>
        <div>
          <h4>Get help</h4>
          <ul>
            <li>Read FAQs</li>
            <li>Restaurants</li>
            <li>Specialities</li>
          </ul>
        </div>
        <div>
          <h4>Contact us</h4>
          <p>69 avenue de la République<br />75011 Paris</p>
        </div>
      </footer>
    </>
  )
}

export default YellowKitchen