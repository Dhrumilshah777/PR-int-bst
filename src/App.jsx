import { useState } from 'react'
import './assets/fonts/fonts.css'
import './style.css'
import './App.css'

function App() {

  return (
    <>
      {/* <!-- NAVBAR --> */}
      <nav className=" navbar navbar-dark navbar-expand-lg navbar-togglable fixed-top">
        <div className="container">
          {/* Navbar brand (mobile) */}
          <a
            className="navbar-brand d-lg-none"
            href="https://yevgenysim-turkey.github.io/touche/index.html"
          >
            Touché
          </a>

          {/* Navbar toggler */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarCollapse"
            aria-controls="navbarCollapse"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Navbar collapse */}
          <div className="collapse navbar-collapse" id="navbarCollapse">
            {/* Left nav */}
            <ul className="navbar-nav">
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="https://yevgenysim-turkey.github.io/touche/about-us.html"
                >
                  About Us
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="https://yevgenysim-turkey.github.io/touche/menu.html"
                >
                  Menu
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="https://yevgenysim-turkey.github.io/touche/reservation.html"
                >
                  Reservation
                </a>
              </li>
            </ul>

            {/* Navbar brand (center) */}
            <a
              className="navbar-brand d-none d-lg-flex mx-lg-auto"
              href="https://yevgenysim-turkey.github.io/touche/index.html"
            >
              Touché
            </a>

            {/* Right nav */}
            <ul className="navbar-nav">
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="https://yevgenysim-turkey.github.io/touche/news-and-events.html"
                >
                  News &amp; Events
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="https://yevgenysim-turkey.github.io/touche/gallery.html"
                >
                  Gallery
                </a>
              </li>
              <li className="nav-item">
                <a
                  className="nav-link"
                  href="https://yevgenysim-turkey.github.io/touche/contact-us.html"
                >
                  Contact
                </a>
              </li>
            </ul>

            {/* Color mode switch */}
            <div className="form-check form-switch form-switch-color-mode ms-lg-3">
              <input
                className="form-check-input"
                type="checkbox"
                role="switch"
                id="colorModeSwitch"
              />
              <label
                className="form-check-label"
                htmlFor="colorModeSwitch"
              ></label>
            </div>
          </div>
        </div>
      </nav>

      {/* welcome  */}
      <header
        data-jarallax=""
        data-speed=".8"
        style={{
          backgroundImage: 'url("./assets2/images/1.jpg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          position: "relative",
          zIndex: 0,
        }}
      // data-jarallax-original-styles="background-image: url("https://yevgenysim-turkey.github.io/touche/assets/img/1.jpg")"
      >
        <div className="d-flex flex-column min-vh-100 bg-black bg-opacity-50 pt-10 pt-md-8 pb-7 pb-md-0">
          <div className="container my-auto">
            <div className="row justify-content-center">
              <div className="col-12 col-md-8 col-lg-6 text-center">
                {/* Preheading */}
                <h6 className="text-xs text-white text-opacity-75">
                  <span className="text-primary">Café</span> / Restaurant
                </h6>

                {/* Heading */}
                <h1 className="display-1 text-white mb-4">Touché</h1>

                {/* Subheading */}
                <p className="text-center text-white text-opacity-75 mb-7">
                  A unique café located in the heart of Los Angeles. Always fresh coffee and biscuits. Open for indoor dining and to-go orders.
                </p>

                {/* Button */}
                <a
                  className="btn btn-outline-primary text-white text-primary-hover mb-7 mb-md-0"
                  href="https://yevgenysim-turkey.github.io/touche/#reservation"
                >
                  Make reservation
                </a>
              </div>
            </div>
          </div>

          <div className="container">
            <div className="row">
              <div className="col-md">
                {/* Social links */}
                <ul className="list-inline text-center text-md-start mb-3 my-md-5">
                  <li className="list-inline-item">
                    <a
                      className="text-white text-opacity-75 text-primary-hover"
                      href="https://yevgenysim-turkey.github.io/touche/#!"
                    >
                      <i className="fab fa-twitter"></i>
                    </a>
                  </li>
                  <li className="list-inline-item ms-5">
                    <a
                      className="text-white text-opacity-75 text-primary-hover"
                      href="https://yevgenysim-turkey.github.io/touche/#!"
                    >
                      <i className="fab fa-facebook-f"></i>
                    </a>
                  </li>
                  <li className="list-inline-item ms-5">
                    <a
                      className="text-white text-opacity-75 text-primary-hover"
                      href="https://yevgenysim-turkey.github.io/touche/#!"
                    >
                      <i className="fab fa-instagram"></i>
                    </a>
                  </li>
                </ul>
              </div>

              <div className="col-md">
                {/* Address */}
                <p className="font-serif text-white text-opacity-75 text-center text-md-end text-lg-end my-md-5">
                  <i className="fas fa-map-marker-alt text-primary me-3"></i>
                  1234 Dining Str., Los Angeles, CA 12345-0000
                </p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* dicover  */}
      <section className="pt-7 pt-md-9">
        <div className="container">
          <div className="row">
            <div className="col-md-2">
              {/* Divider */}
              <hr className="hr-sm text-primary" />

              {/* Text */}
              <p className="fs-lg lh-lg text-body-emphasis mb-5 mb-md-0">
                Take a coffee break or enjoy a meal.
              </p>
            </div>

            <div className="col-md-4">
              {/* Media */}
              <div className="media-decoration media-decoration-1 mb-5 mb-md-0">
                {/* Border */}
                <div
                  className="media-decoration-border"
                  data-jarallax-element="-40"
                ></div>

                {/* Image */}
                <img
                  className="media-decoration-img img-fluid"
                  src="./assets2/images/2.jpg"
                  alt="Coffee and meal"
                />
              </div>
            </div>

            <div className="col-md-5 align-self-center mx-auto">
              {/* Heading */}
              <h2 className="mb-2">
                <em>Always</em> amazing experience
              </h2>

              {/* Text */}
              <p className="mb-0">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Molestias
                veritatis nisi, consequatur, laborum libero a neque ducimus. Porro
                rem illum quo nostrum quisquam asperiores. Possimus facilis velit,
                voluptatibus!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* discover 2 */}
      <section className="py-7 py-md-9">
        <div className="container">
          <div className="row">
            <div className="col-md-2 order-md-2 align-self-end">
              {/* Divider */}
              <hr className="hr-sm text-primary" />

              {/* Text */}
              <p className="fs-lg lh-lg text-body-emphasis mb-5 mb-md-0">
                Great variety of foods you will enjoy.
              </p>
            </div>

            <div className="col-md-4 order-md-3">
              {/* Media */}
              <div className="media-decoration media-decoration-1 mb-5 mb-md-0">
                {/* Solid */}
                <div
                  className="media-decoration-solid"
                  data-jarallax-element="-40"
                  style={{ transform: "translate3d(0px, 136.893px, 0px)" }}
                >
                  <div
                    id="jarallax-container-2"
                    className="jarallax-container"
                    style={{
                      position: "absolute",
                      top: "0px",
                      left: "0px",
                      width: "100%",
                      height: "100%",
                      overflow: "hidden",
                      zIndex: -100,
                      clipPath: "polygon(0px 0px, 100% 0px, 100% 100%, 0px 100%)"
                    }}
                  >
                    <div
                      style={{
                        pointerEvents: "none",
                        transformStyle: "preserve-3d",
                        backfaceVisibility: "hidden",
                        position: "fixed"
                      }}
                    ></div>
                  </div>
                </div>

                {/* Border */}
                <div
                  className="media-decoration-border"
                  data-jarallax-element="-40"
                  style={{ transform: "translate3d(0px, 147.318px, 0px)" }}
                >
                  <div
                    id="jarallax-container-3"
                    className="jarallax-container"
                    style={{
                      position: "absolute",
                      top: "0px",
                      left: "0px",
                      width: "100%",
                      height: "100%",
                      overflow: "hidden",
                      zIndex: -100,
                      clipPath: "polygon(0px 0px, 100% 0px, 100% 100%, 0px 100%)"
                    }}
                  >
                    <div
                      style={{
                        pointerEvents: "none",
                        transformStyle: "preserve-3d",
                        backfaceVisibility: "hidden",
                        position: "fixed"
                      }}
                    ></div>
                  </div>
                </div>

                {/* Image */}
                <img
                  className="media-decoration-img img-fluid"
                  src="./assets2/images/7.jpg"
                  alt="..."
                />
              </div>
            </div>

            <div className="col-md-5 order-md-1 align-self-center mx-auto">
              {/* Heading */}
              <h2 className="mb-2">
                <em>Beautiful</em> outdoor seating
              </h2>

              {/* Text */}
              <p className="mb-0">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ullam quae
                similique asperiores consequatur! Nihil temporibus qui enim.
                Accusamus voluptates a, et quidem! Quo, et?
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* about  */}
      <section
        data-jarallax=""
        data-speed=".8"
        style={{
          backgroundImage: "none",
          position: "relative",
          zIndex: 0
        }}
        data-jarallax-original-styles="background-image: url(assets/img/19.jpg)"
      >
        <div className="min-vh-100 py-7 py-md-9 bg-gradient-bottom-end-white">
          <div className="container">
            <div className="row">
              <div className="col-12 col-md-6 col-lg-4">
                {/* Divider */}
                <hr className="hr-sm text-primary" />

                {/* Text */}
                <p className="fs-lg lh-lg text-black mb-0">
                  Enjoy our specialty coffees and award winning doughnuts in a friendly atmosphere.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          id="jarallax-container-4"
          className="jarallax-container"
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            overflow: "hidden",
            zIndex: -100,
            clipPath: "polygon(0px 0px, 100% 0px, 100% 100%, 0px 100%)"
          }}
        >
          <div
            style={{
              backgroundPosition: "50% 50%",
              backgroundSize: "cover",
              backgroundRepeat: "no-repeat",
              backgroundImage:
                'url("https://yevgenysim-turkey.github.io/touche/assets/img/19.jpg")',
              position: "fixed",
              top: 0,
              left: 0,
              width: "1351px",
              height: "641px",
              overflow: "hidden",
              pointerEvents: "none",
              transformStyle: "preserve-3d",
              backfaceVisibility: "hidden",
              marginTop: 0
            }}
          ></div>
        </div>
      </section>

      {/* menu  */}
      <section className="py-7 py-md-9 border-bottom">
        <div className="container">
          {/* Heading */}
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6 text-center">
              <h2 className="mb-2">Menu options</h2>
              <p className="mb-6">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Ratione
                numquam eos perferendis itaque hic unde, ad, laudantium minima.
              </p>
            </div>
          </div>

          {/* Navigation */}
          <div className="row">
            <div className="col">
              <div
                className="nav justify-content-center mb-6"
                id="menuTabs"
                role="tablist"
              >
                <a
                  className="nav-link active"
                  id="mainsTab"
                  data-bs-toggle="tab"
                  href="#mains"
                  role="tab"
                  aria-controls="mains"
                  aria-selected="true"
                >
                  Mains
                </a>
                <a
                  className="nav-link"
                  id="lunchTab"
                  data-bs-toggle="tab"
                  href="#lunch"
                  role="tab"
                  aria-controls="lunch"
                >
                  Lunch
                </a>
                <a
                  className="nav-link"
                  id="dinnerTab"
                  data-bs-toggle="tab"
                  href="#dinner"
                  role="tab"
                  aria-controls="dinner"
                >
                  Dinner
                </a>
                <a
                  className="nav-link"
                  id="drinksTab"
                  data-bs-toggle="tab"
                  href="#drinks"
                  role="tab"
                  aria-controls="drinks"
                >
                  Drinks
                </a>
              </div>
            </div>
          </div>

          {/* Tab Content */}
          <div className="row">
            <div className="col-12">
              <div className="tab-content" id="menuContent">
                {/* Mains Tab */}
                <div
                  className="tab-pane fade show active"
                  id="mains"
                  role="tabpanel"
                  aria-labelledby="mainsTab"
                >
                  <div className="row">
                    {[
                      {
                        img: "/assets2/images/26.jpg",
                        title: "Lorem ipsum dolor sit amet",
                        desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi, obcaecati! Sapiente laudantium.",
                        price: "$15",
                      },
                      {
                        img: "/assets2/images/27.jpg",
                        title: "Fusce id ante ut arcu",
                        desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi, obcaecati! Sapiente laudantium.",
                        price: "$23",
                      },
                      {
                        img: "/assets2/images/28.jpg",
                        title: "Fusce sed dolor eget tortor",
                        desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi, obcaecati! Sapiente laudantium.",
                        price: "$16",
                      },
                      {
                        img: "/assets2/images/29.jpg",
                        title: "Fusce id ante ut arcu",
                        desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi, obcaecati! Sapiente laudantium.",
                        price: "$23",
                      },
                      {
                        img: "/assets2/images/30.jpg",
                        title: "Fusce id ante ut arcu",
                        desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi, obcaecati! Sapiente laudantium.",
                        price: "$23",
                      },
                      {
                        img: "/assets2/images/31.jpg",
                        title: "Fusce id ante ut arcu",
                        desc: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi, obcaecati! Sapiente laudantium.",
                        price: "$23",
                      },
                    ].map((item, index) => (
                      <div key={index} className="col-12 col-md-6">
                        <div className="py-3 border-bottom">
                          <div className="row">
                            <div className="col-3 align-self-center">
                              <div className="ratio ratio-1x1">
                                <img
                                  className="object-fit-cover"
                                  src={item.img}
                                  alt={item.title}
                                />
                              </div>
                            </div>
                            <div className="col-7">
                              <h5 className="mb-2">{item.title}</h5>
                              <p className="mb-0">{item.desc}</p>
                            </div>
                            <div className="col-2">
                              <div className="fs-4 font-serif text-center text-body-emphasis">
                                {item.price}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* reservation */}
      <section className="py-7 py-md-9 bg-light" id="reservation">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6 text-center">
              {/* Heading */}
              <h2 className="mb-2">Make online reservation</h2>

              {/* Subheading */}
              <p className="mb-6">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam illo
                praesentium sequi in cum, beatae maiores quae qui.
              </p>
            </div>
          </div>
          <div className="row justify-content-lg-center">
            <div className="col-lg-8">
              {/* Form */}
              <form>
                <div className="row gx-3">
                  <div className="col-md-6">
                    {/* Contact number (hidden) */}
                    <input type="hidden" name="contact_number" />

                    {/* Full name */}
                    <div className="mb-3">
                      <label className="visually-hidden" htmlFor="user_name">
                        Full name
                      </label>
                      <input
                        className="form-control"
                        id="user_name"
                        name="user_name"
                        type="text"
                        placeholder="Full name"
                        required
                      />
                    </div>

                    {/* Phone number */}
                    <div className="mb-3">
                      <label className="visually-hidden" htmlFor="user_phone">
                        Phone number
                      </label>
                      <input
                        className="form-control"
                        id="user_phone"
                        name="user_phone"
                        type="tel"
                        placeholder="Phone number"
                        required
                      />
                    </div>

                    {/* Email address */}
                    <div className="mb-3">
                      <label className="visually-hidden" htmlFor="user_email">
                        Email address
                      </label>
                      <input
                        className="form-control"
                        id="user_email"
                        name="user_email"
                        type="email"
                        placeholder="Email address"
                        required
                      />
                    </div>
                  </div>

                  <div className="col-md-6">
                    {/* Guests */}
                    <div className="mb-3">
                      <label className="visually-hidden" htmlFor="guests">
                        Guests
                      </label>
                      <select
                        className="form-select"
                        id="guests"
                        name="guests"
                        required
                      >
                        <option value="1">1 person</option>
                        <option value="2" selected>
                          2 persons
                        </option>
                        <option value="3">3 persons</option>
                        <option value="4">4 persons</option>
                        <option value="5">5 persons</option>
                      </select>
                    </div>

                    {/* Date */}
                    <div className="mb-3">
                      <label className="visually-hidden" htmlFor="date">
                        Date
                      </label>
                      <input
                        className="form-control"
                        id="date"
                        name="date"
                        type="date"
                        defaultValue="2021-02-12"
                        required
                      />
                    </div>

                    {/* Time */}
                    <div className="mb-3">
                      <label className="visually-hidden" htmlFor="time">
                        Time
                      </label>
                      <input
                        className="form-control"
                        id="time"
                        name="time"
                        type="time"
                        defaultValue="18:00"
                        required
                      />
                    </div>
                  </div>

                  <div className="col text-center">
                    {/* Button */}
                    <button className="btn btn-outline-primary" type="submit">
                      Reserve a table
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* events  */}
      <section className="pt-7 pt-md-9">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6 text-center">
              {/* Heading */}
              <h2 className="mb-2">Upcoming events</h2>

              {/* Subheading */}
              <p className="mb-6">Commodi rem veritatis quis eaque mollitia.</p>
            </div>
          </div>
        </div>

        <div className="events">
          {/* Event One */}
          <div className="event">
            <div className="event-sm collapse">
              <div className="container">
                <div className="row align-items-center py-6">
                  <div className="col-3 col-md-2 col-lg-1">
                    {/* Date */}
                    <time className="d-block text-center text-body-emphasis" dateTime="2017-09-30">
                      <span className="d-block mb-2 display-6 font-serif">30</span>
                      <span>Sep</span>
                    </time>
                  </div>
                  <div className="col-9 col-md-7 col-lg-8">
                    {/* Heading */}
                    <div
                      className="h4 mb-4 mb-md-0"
                      data-bs-toggle="collapse"
                      data-bs-target="#eventOne"
                      aria-controls="eventOne"
                      role="button"
                    >
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorum voluptas, aut ea quae!
                    </div>
                  </div>
                  <div className="col-9 offset-3 col-md-3 offset-md-0 text-md-right">
                    {/* Button */}
                    <a
                      className="btn btn-outline-primary"
                      href="https://yevgenysim-turkey.github.io/touche/#section_reservation"
                    >
                      Reserve a table
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="event-lg collapse show bg-cover"
              id="eventOne"
              style={{ backgroundImage: "url(./assets2/images/8.jpg)" }}
            >
              <div className="bg-black bg-opacity-50">
                <div className="container">
                  <div className="row py-10">
                    <div className="col-md-8 col-lg-5">
                      {/* Date */}
                      <h3 className="text-xs text-primary">
                        <time dateTime="2017-09-30">September 30, 2017</time>
                      </h3>

                      {/* Heading */}
                      <h2 className="mb-3 text-white">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorum voluptas, aut ea quae!
                      </h2>

                      {/* Description */}
                      <p className="mb-6 text-white text-opacity-75">
                        Alias earum, labore doloremque iusto a modi et, dolorem veritatis iste quis ab. Facere est optio,
                        voluptate molestias aspernatur impedit perferendis odit?
                      </p>

                      {/* Button */}
                      <a
                        className="btn btn-outline-primary text-white text-primary-hover"
                        href="https://yevgenysim-turkey.github.io/touche/#section_reservation"
                      >
                        Reserve a table
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Event Two */}
          <div className="event">
            <div className="event-sm collapse show">
              <div className="container border-top">
                <div className="row align-items-center py-6">
                  <div className="col-3 col-md-2 col-lg-1">
                    {/* Date */}
                    <time className="d-block text-center text-body-emphasis" dateTime="2017-09-29">
                      <span className="d-block mb-2 display-6 font-serif">29</span>
                      <span>Sep</span>
                    </time>
                  </div>
                  <div className="col-9 col-md-7 col-lg-8">
                    {/* Heading */}
                    <div
                      className="h4 mb-4 mb-md-0"
                      data-bs-toggle="collapse"
                      data-bs-target="#eventTwo"
                      aria-controls="eventTwo"
                      role="button"
                    >
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorum voluptas, aut ea quae!
                    </div>
                  </div>
                  <div className="col-9 offset-3 col-md-3 offset-md-0 text-md-right">
                    {/* Button */}
                    <a
                      className="btn btn-outline-primary"
                      href="https://yevgenysim-turkey.github.io/touche/#section_reservation"
                    >
                      Reserve a table
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="event-lg collapse bg-cover"
              id="eventTwo"
              style={{ backgroundImage: "url(./assets2/images/9.jpg)" }}
            >
              <div className="bg-black bg-opacity-50">
                <div className="container">
                  <div className="row py-10">
                    <div className="col-md-8 col-lg-5">
                      {/* Date */}
                      <h3 className="text-xs text-primary">
                        <time dateTime="2017-09-29">September 29, 2017</time>
                      </h3>

                      {/* Heading */}
                      <h2 className="mb-3 text-white">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorum voluptas, aut ea quae!
                      </h2>

                      {/* Description */}
                      <p className="mb-6 text-white text-opacity-75">
                        Alias earum, labore doloremque iusto a modi et, dolorem veritatis iste quis ab. Facere est optio,
                        voluptate molestias aspernatur impedit perferendis odit?
                      </p>

                      {/* Button */}
                      <a
                        className="btn btn-outline-primary text-white text-primary-hover"
                        href="https://yevgenysim-turkey.github.io/touche/#section_reservation"
                      >
                        Reserve a table
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Event Three */}
          <div className="event">
            <div className="event-sm collapse show">
              <div className="container border-top">
                <div className="row align-items-center py-6">
                  <div className="col-3 col-md-2 col-lg-1">
                    {/* Date */}
                    <time className="d-block text-center text-body-emphasis" dateTime="2017-09-28">
                      <span className="d-block mb-2 display-6 font-serif">28</span>
                      <span>Sep</span>
                    </time>
                  </div>
                  <div className="col-9 col-md-7 col-lg-8">
                    {/* Heading */}
                    <div
                      className="h4 mb-4 mb-md-0"
                      data-bs-toggle="collapse"
                      data-bs-target="#eventThree"
                      aria-controls="eventThree"
                      role="button"
                    >
                      Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorum voluptas, aut ea quae!
                    </div>
                  </div>
                  <div className="col-9 offset-3 col-md-3 offset-md-0 text-md-right">
                    {/* Button */}
                    <a
                      className="btn btn-outline-primary"
                      href="https://yevgenysim-turkey.github.io/touche/#section_reservation"
                    >
                      Reserve a table
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <div
              className="event-lg collapse bg-cover"
              id="eventThree"
              style={{ backgroundImage: "url(./assets2/images/10.jpg)" }}
            >
              <div className="bg-black bg-opacity-50">
                <div className="container">
                  <div className="row py-10">
                    <div className="col-md-8 col-lg-5">
                      {/* Date */}
                      <h3 className="text-xs text-primary">
                        <time dateTime="2017-09-28">September 28, 2017</time>
                      </h3>

                      {/* Heading */}
                      <h2 className="mb-3 text-white">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Dolorum voluptas, aut ea quae!
                      </h2>

                      {/* Description */}
                      <p className="mb-6 text-white text-opacity-75">
                        Alias earum, labore doloremque iusto a modi et, dolorem veritatis iste quis ab. Facere est optio,
                        voluptate molestias aspernatur impedit perferendis odit?
                      </p>

                      {/* Button */}
                      <a
                        className="btn btn-outline-primary text-white text-primary-hover"
                        href="https://yevgenysim-turkey.github.io/touche/#section_reservation"
                      >
                        Reserve a table
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* newsletter */}
      <section className="py-7 py-md-9 bg-light">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6 text-center">
              {/* Heading */}
              <h2 className="mb-2">Newsletter</h2>

              {/* Subheading */}
              <p className="mb-6">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Quisquam illo
                praesentium sequi in cum, beatae maiores quae qui.
              </p>
            </div>
          </div>

          <div className="row justify-content-center">
            <div className="col-lg-6">
              {/* Begin Mailchimp Signup Form */}
              <div id="mc_embed_signup">
                <form
                  action="https://gmail.us6.list-manage.com/subscribe/post?u=c7b7808bb5a16b9f09c4e1fe0&amp;id=96b8442f9a"
                  method="post"
                  id="mc-embedded-subscribe-form"
                  name="mc-embedded-subscribe-form"
                  target="_blank"
                  noValidate
                >
                  <div className="row justify-content-center gx-3" id="mc_embed_signup_scroll">
                    <div className="col">
                      <label className="visually-hidden" htmlFor="mce-EMAIL">
                        Email Address
                      </label>
                      <input
                        className="form-control"
                        type="email"
                        name="EMAIL"
                        id="mce-EMAIL"
                      />
                    </div>

                    <div className="visually-hidden" id="mce-responses">
                      <div className="response" id="mce-error-response" style={{ display: "none" }}></div>
                      <div className="response" id="mce-success-response" style={{ display: "none" }}></div>
                    </div>

                    {/* Anti-bot hidden field */}
                    <div style={{ position: "absolute", left: "-5000px" }} aria-hidden="true">
                      <input
                        type="text"
                        name="b_c7b7808bb5a16b9f09c4e1fe0_96b8442f9a"
                        tabIndex="-1"
                        defaultValue=""
                      />
                    </div>

                    <div className="col-auto">
                      <input
                        className="btn btn-outline-primary"
                        type="submit"
                        value="Subscribe"
                        name="subscribe"
                        id="mc-embedded-subscribe"
                      />
                    </div>
                  </div>
                </form>
              </div>
              {/* End mc_embed_signup */}
            </div>
          </div>
        </div>
      </section>

      {/* gallery  */}
      <section className="py-7 py-md-9">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-12 col-md-8 col-lg-6 text-center">

              <h2 className="mb-2">Our gallery</h2>


              <p className="mb-6">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              </p>
            </div>
          </div>

          <div className="row gx-3" data-isotope>
            <div className="col-6 col-sm-6 col-md-4">
              <a
                className="d-block mb-3"
                href="#"
                data-bigpicture='{ "imgSrc": "./assets2/images/11.jpg" }'
              >
                <img className="img-fluid" src="./assets2/images/11.jpg" alt="Gallery item" />
              </a>
            </div>

            <div className="col-6 col-sm-6 col-md-4">
              <a
                className="d-block mb-3"
                href="#"
                data-bigpicture='{ "imgSrc": "./assets2/images/13.jpg" }'
              >
                <img className="img-fluid" src="./assets2/images/13.jpg" alt="Gallery item" />
              </a>
            </div>

            <div className="col-6 col-sm-6 col-md-4">
              <a
                className="d-block mb-3"
                href="#"
                data-bigpicture='{ "imgSrc": "/assets2/images/15.jpg" }'
              >
                <img className="img-fluid" src="/assets2/images/15.jpg" alt="Gallery item" />
              </a>
            </div>

            <div className="col-6 col-sm-6 col-md-4">
              <a
                className="d-block mb-3"
                href="#"
                data-bigpicture='{ "imgSrc": "/assets2/images/14.jpg" }'
              >
                <img className="img-fluid" src="/assets2/images/14.jpg" alt="Gallery item" />
              </a>
            </div>

            <div className="col-6 col-sm-6 col-md-4">
              <a
                className="d-block mb-3"
                href="#"
                data-bigpicture='{ "imgSrc": "/assets2/images/18.jpg" }'
              >
                <img className="img-fluid" src="/assets2/images/18.jpg" alt="Gallery item" />
              </a>
            </div>

            <div className="col-6 col-sm-6 col-md-4">
              <a
                className="d-block mb-3"
                href="#"
                data-bigpicture='{ "imgSrc": "/assets2/images/17.jpg" }'
              >
                <img className="img-fluid" src="/assets2/images/17.jpg" alt="Gallery item" />
              </a>
            </div>


          </div>
        </div>
      </section>


      {/* footer  */}
      <footer className="py-7 py-md-9 bg-black">
        <div className="container px-4">
          <div className="row gx-7">
            {/* About Us */}
            <div className="col-sm-4">
              <h5 className="text-xs text-primary">About Us</h5>
              <p className="mb-6">
                Lorem ipsum dolor sit amet, consectetur adipisicing elit. Corrupti dolorum,
                sint corporis nostrum, possimus unde eos vitae eius quasi saepe.
              </p>
            </div>

            {/* Contact Info */}
            <div className="col-sm-4">
              <h5 className="text-xs text-primary">Contact info</h5>
              <ul className="list-unstyled mb-6">
                <li className="d-flex mb-2">
                  {/* <span className="bi bi-geo-alt-fill"></span> */}
                  1234 Altschul, Los Angeles, CA 10027-0000
                </li>
                <li className="d-flex mb-2">

                  +1 987 654 3210
                </li>
                <li className="d-flex">
                  <a href="mailto:admin@domain.com">admin@domain.com</a>
                </li>
              </ul>
            </div>

            {/* Opening Hours */}
            <div className="col-sm-4">
              <h5 className="text-xs text-primary">Opening hours</h5>
              <div className="mb-3">
                <div className="text-xs">Monday - Thursday</div>
                <div className="font-serif">10:00 AM - 11:00 PM</div>
              </div>
              <div className="mb-6">
                <div className="text-xs">Friday - Sunday</div>
                <div className="font-serif">12:00 AM - 03:00 AM</div>
              </div>
            </div>
          </div>

          {/* Copyright */}
          <div className="row">
            <div className="col-12">
              <div className="d-flex align-items-center">
                <hr className="hr-sm me-3" style={{ height: "1px" }} />
                © 2021 Touché. All rights reserved.
              </div>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}

export default App
