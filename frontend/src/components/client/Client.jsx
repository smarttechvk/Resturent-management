"use client";
import axios from "axios";
import React, { useEffect, useState } from "react";

const categories = [
  "All Items",
  "Pizza",
  "Burger",
  "Biryani",
  "Chinese",
  "South Indian",
  "Desserts",
  "Drinks",
];

// const foods = [
//   {
//     id: 1,
//     name: "Paneer Tikka Pizza",
//     category: "Pizza",
//     type: "Veg",
//     price: 249,
//     oldPrice: 299,
//     rating: 4.8,
//     time: "20-25 min",
//     description:
//       "Loaded with paneer tikka, mozzarella cheese and fresh vegetables.",
//     image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=800",
//     popular: true,
//   },
//   {
//     id: 2,
//     name: "Classic Cheese Burger",
//     category: "Burger",
//     type: "Veg",
//     price: 149,
//     oldPrice: 199,
//     rating: 4.7,
//     time: "15-20 min",
//     description: "Crispy patty, melted cheese, fresh lettuce and creamy sauce.",
//     image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800",
//     popular: true,
//   },
//   {
//     id: 3,
//     name: "Chicken Dum Biryani",
//     category: "Biryani",
//     type: "Non-Veg",
//     price: 279,
//     oldPrice: 329,
//     rating: 4.9,
//     time: "25-30 min",
//     description:
//       "Authentic dum biryani cooked with aromatic spices and tender chicken.",
//     image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=800",
//     popular: true,
//   },
//   {
//     id: 4,
//     name: "Margherita Pizza",
//     category: "Pizza",
//     type: "Veg",
//     price: 199,
//     oldPrice: 249,
//     rating: 4.6,
//     time: "20-25 min",
//     description: "Classic pizza topped with mozzarella cheese and fresh basil.",
//     image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?w=800",
//     popular: false,
//   },
//   {
//     id: 5,
//     name: "Crispy Chicken Burger",
//     category: "Burger",
//     type: "Non-Veg",
//     price: 189,
//     oldPrice: 229,
//     rating: 4.8,
//     time: "15-20 min",
//     description: "Crunchy chicken fillet with fresh veggies and special mayo.",
//     image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=800",
//     popular: true,
//   },
//   {
//     id: 6,
//     name: "Veg Hakka Noodles",
//     category: "Chinese",
//     type: "Veg",
//     price: 169,
//     oldPrice: 199,
//     rating: 4.5,
//     time: "15-20 min",
//     description: "Wok-tossed noodles with fresh vegetables and Chinese sauces.",
//     image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800",
//     popular: false,
//   },
//   {
//     id: 7,
//     name: "Butter Chicken",
//     category: "Main Course",
//     type: "Non-Veg",
//     price: 299,
//     oldPrice: 349,
//     rating: 4.9,
//     time: "25-30 min",
//     description: "Tender chicken cooked in rich, creamy tomato gravy.",
//     image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800",
//     popular: true,
//   },
//   {
//     id: 8,
//     name: "Chocolate Brownie",
//     category: "Desserts",
//     type: "Veg",
//     price: 119,
//     oldPrice: 149,
//     rating: 4.7,
//     time: "10-15 min",
//     description:
//       "Rich chocolate brownie served with delicious chocolate sauce.",
//     image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800",
//     popular: false,
//   },
//   {
//     id: 9,
//     name: "Cold Coffee",
//     category: "Drinks",
//     type: "Veg",
//     price: 99,
//     oldPrice: 129,
//     rating: 4.6,
//     time: "5-10 min",
//     description: "Chilled creamy coffee topped with a layer of frothy cream.",
//     image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800",
//     popular: false,
//   },
// ];

const Client = () => {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:3000/v1/menu/getmenu")
      .then((responce) => {
        setFoods(responce.data.menuData);
        // console.log(responce.data);
      })
      .catch((error) => {
        console.log(error);
      });
  });

  return (
    <div className="min-h-screen bg-[#faf9f6] text-gray-900">
      {/* NAVBAR */}
      {/* <header className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-500 text-2xl text-white">
              🍽️
            </div>
            <div>
              <h1 className="text-xl font-extrabold tracking-tight">
                Food<span className="text-orange-500">Nest.</span>
              </h1>
              <p className="text-xs text-gray-500">Delicious moments</p>
            </div>
          </div>

          <div className="hidden items-center gap-7 text-sm font-medium text-gray-600 md:flex">
            <a href="#" className="text-orange-500">
              Home
            </a>
            <a href="#menu" className="hover:text-orange-500">
              Our Menu
            </a>
            <a href="#popular" className="hover:text-orange-500">
              Popular
            </a>
            <a href="#about" className="hover:text-orange-500">
              About Us
            </a>
          </div>

          <button className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-200">
            🛒 Cart (0)
          </button>
        </div>
      </header> */}

      <main className="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        {/* HERO BANNER */}
        <section className="relative overflow-hidden rounded-3xl bg-[#25160f]">
          <div className="absolute inset-0">
            <img
              src="https://images.unsplash.com/photo-1513104890138-7c749659a591?w=1600"
              alt="Delicious food"
              className="h-full w-full object-cover opacity-40"
            />
          </div>

          <div className="relative grid items-center gap-8 px-6 py-14 sm:px-12 md:grid-cols-2 md:py-20">
            <div className="max-w-xl text-white">
              <span className="inline-block rounded-full bg-orange-500/20 px-4 py-2 text-xs font-bold text-orange-300">
                ✨ FRESH FOOD, HAPPY MOOD
              </span>

              <h2 className="mt-6 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                Delicious Food
                <br />
                <span className="text-orange-400">Made With Love.</span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-gray-300 sm:text-base">
                Explore our delicious menu, prepared with fresh ingredients and
                authentic flavours. Every bite is a little happiness.
              </p>

              <a
                href="#menu"
                className="mt-8 inline-flex rounded-xl bg-orange-500 px-7 py-4 font-bold text-white transition hover:bg-orange-600"
              >
                Explore Menu →
              </a>
            </div>

            <div className="hidden justify-center md:flex">
              <img
                src="https://images.unsplash.com/photo-1579751626657-72bc17010498?w=700"
                alt="Special pizza"
                className="h-72 w-72 rounded-full border-8 border-white/20 object-cover shadow-2xl lg:h-96 lg:w-96"
              />
            </div>
          </div>
        </section>

        {/* RESTAURANT INFO */}
        <section className="my-8 flex flex-wrap items-center justify-between gap-5 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
          <div>
            <h2 className="text-xl font-extrabold">FoodNest Restaurant</h2>
            <p className="mt-1 text-sm text-gray-500">
              Multi Cuisine · Indian · Chinese · Fast Food
            </p>
          </div>

          <div className="flex flex-wrap gap-5">
            <div>
              <p className="font-bold text-green-600">★ 4.8/5</p>
              <p className="text-xs text-gray-500">Customer Rating</p>
            </div>
            <div>
              <p className="font-bold">25-35 min</p>
              <p className="text-xs text-gray-500">Delivery Time</p>
            </div>
            <div>
              <p className="font-bold">₹199</p>
              <p className="text-xs text-gray-500">Minimum Order</p>
            </div>
          </div>
        </section>

        {/* MENU SECTION */}
        <section id="menu" className="py-8">
          <div className="mb-7">
            <p className="text-sm font-bold uppercase tracking-widest text-orange-500">
              Discover Our Menu
            </p>
            <h2 className="mt-2 text-3xl font-black sm:text-4xl">
              Explore Our{" "}
              <span className="text-orange-500">Delicious Food</span>
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              Choose your favourite food from our wide variety of dishes.
            </p>
          </div>

          {/* SEARCH */}
          <div className="mb-6 flex flex-col gap-3 sm:flex-row">
            <div className="flex flex-1 items-center gap-3 rounded-xl border border-gray-200 bg-white px-4 py-3">
              <span className="text-xl">🔍</span>
              <input
                type="text"
                placeholder="Search for pizza, burger, biryani..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <button className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold">
              ⚙️ Filters
            </button>
          </div>

          {/* CATEGORIES */}
          <div className="mb-7 flex gap-3 overflow-x-auto pb-3">
            {categories.map((category, index) => (
              <button
                key={category}
                className={`shrink-0 rounded-full px-6 py-3 text-sm font-bold transition ${
                  index === 0
                    ? "bg-orange-500 text-white shadow-lg shadow-orange-200"
                    : "border border-gray-200 bg-white text-gray-600 hover:border-orange-500 hover:text-orange-500"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FOOD TYPE + PRICE FILTERS */}
          <div className="mb-8 flex flex-col justify-between gap-5 rounded-2xl border border-gray-100 bg-white p-5 md:flex-row md:items-center">
            <div>
              <p className="mb-3 text-sm font-bold">Food Preference</p>
              <div className="flex flex-wrap gap-3">
                <button className="rounded-lg border border-green-500 bg-green-50 px-4 py-2 text-sm font-bold text-green-700">
                  🟢 Veg
                </button>
                <button className="rounded-lg border border-red-500 bg-red-50 px-4 py-2 text-sm font-bold text-red-700">
                  🔴 Non-Veg
                </button>
                <button className="rounded-lg border border-gray-200 px-4 py-2 text-sm font-bold">
                  All Food
                </button>
              </div>
            </div>

            <div className="w-full md:max-w-xs">
              <div className="mb-3 flex justify-between">
                <p className="text-sm font-bold">Price Range</p>
                <p className="text-sm font-bold text-orange-500">₹50 - ₹500</p>
              </div>
              <input
                type="range"
                min="50"
                max="500"
                defaultValue="350"
                className="w-full accent-orange-500"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>₹50</span>
                <span>₹500+</span>
              </div>
            </div>
          </div>

          {/* FOOD GRID */}
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h3 className="text-2xl font-black">Our Food Menu</h3>
              <p className="mt-1 text-sm text-gray-500">
                Explore all available dishes
              </p>
            </div>
            <p className="text-sm font-semibold text-gray-500">
              Showing {foods.length} Items
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {foods.map((food, index) => (
              <article
                key={index}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={food.image}
                    alt={food.name}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
                  />

                  {food.popular && (
                    <span className="absolute left-3 top-3 rounded-full bg-orange-500 px-3 py-1.5 text-xs font-bold text-white">
                      🔥 Bestseller
                    </span>
                  )}

                  <span className="absolute right-3 top-3 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-gray-800 shadow">
                    {food.type === "Veg" ? "🟢 Veg" : "🔴 Non-Veg"}
                  </span>

                  <span className="absolute bottom-3 right-3 rounded-lg bg-white/95 px-3 py-1 text-xs font-bold">
                    ★ {food.rating}
                  </span>
                </div>

                <div className="p-5">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-orange-500">
                      {food.category}
                    </span>
                    <span className="text-xs text-gray-400">◷ {food.time}</span>
                  </div>

                  <h4 className="text-lg font-extrabold">{food.name}</h4>

                  <p className="mt-2 min-h-10 text-sm leading-6 text-gray-500">
                    {food.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                      <span className="text-xl font-black">₹{food.price}</span>
                      <span className="ml-2 text-sm text-gray-400 line-through">
                        ₹{food.oldPrice}
                      </span>
                    </div>

                    <button className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600">
                      + Add
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* SPECIAL OFFER */}
        <section className="my-12 overflow-hidden rounded-3xl bg-gradient-to-r from-orange-600 to-red-500 px-6 py-10 text-white sm:px-12">
          <div className="flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
            <div>
              <span className="text-sm font-bold uppercase tracking-widest text-orange-100">
                Special Offer
              </span>
              <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                Get 20% OFF on Your First Order!
              </h2>
              <p className="mt-3 text-sm text-orange-100">
                Delicious food, amazing taste and exciting offers.
              </p>
            </div>

            <button className="shrink-0 rounded-xl bg-white px-8 py-4 font-extrabold text-orange-600 shadow-lg">
              ORDER NOW →
            </button>
          </div>
        </section>

        {/* FOOTER */}
        <footer id="about" className="mt-12 border-t border-gray-200 py-10">
          <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-4">
            <div>
              <h2 className="text-2xl font-black">
                Food<span className="text-orange-500">Nest.</span>
              </h2>
              <p className="mt-3 text-sm leading-6 text-gray-500">
                Serving happiness with every delicious bite. Fresh food,
                authentic flavours and unforgettable taste.
              </p>
            </div>

            <div>
              <h3 className="font-bold">Quick Links</h3>
              <div className="mt-4 space-y-3 text-sm text-gray-500">
                <p>Home</p>
                <p>Our Menu</p>
                <p>Popular Dishes</p>
                <p>About Us</p>
              </div>
            </div>

            <div>
              <h3 className="font-bold">Opening Hours</h3>
              <div className="mt-4 space-y-3 text-sm text-gray-500">
                <p>Monday - Friday: 10 AM - 10 PM</p>
                <p>Saturday - Sunday: 11 AM - 11 PM</p>
              </div>
            </div>

            <div>
              <h3 className="font-bold">Contact Us</h3>
              <div className="mt-4 space-y-3 text-sm text-gray-500">
                <p>📍 Patna, Bihar, India</p>
                <p>📞 +91 98765 43210</p>
                <p>✉️ hello@foodnest.com</p>
              </div>
            </div>
          </div>

          <div className="mt-10 border-t border-gray-200 pt-6 text-center text-xs text-gray-400">
            © 2026 FoodNest Restaurant. All Rights Reserved.
          </div>
        </footer>
      </main>
    </div>
  );
};

export default Client;
