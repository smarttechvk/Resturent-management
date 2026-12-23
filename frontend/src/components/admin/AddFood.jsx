"use client";
import React from "react";
import { useForm } from "react-hook-form";

const AddFood = () => {
  const { register, handleSubmit } = useForm();

  const onSubmit = async (data) => {
    const responce = await fetch("http://localhost:3000/v1/menu/addmenu", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
  };
  return (
    <div className="min-h-screen text-black  bg-orange-50 flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl border border-orange-100 overflow-hidden">
        {/* Header */}
        <div className="bg-orange-500 px-8 py-7 text-white">
          <h1 className="text-2xl font-bold">Add New Food 🍽️</h1>
          <p className="text-orange-100 text-sm mt-1">
            Add delicious food to your menu
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="p-8 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Food Name
            </label>
            <input
              type="text"
              {...register("name")}
              placeholder="Enter food name"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Description
            </label>
            <input
              type="text"
              {...register("desc")}
              placeholder="Enter food description"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Price (₹)
            </label>
            <input
              type="number"
              {...register("price")}
              placeholder="Enter food price"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Category
            </label>
            <select
              name=""
              id=""
              {...register("category")}
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition text-gray-700 cursor-pointer"
            >
              <option value="veg">Veg</option>
              <option value="nonveg">Non Veg</option>
            </select>
          </div>

          <div>
            <input
              type="text"
              {...register("images")}
              placeholder="Enter image URL"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-100 transition"
            />
          </div>
          {/* buttons */}
          <div className="flex gap-4 pt-3">
            <button
              type="submit"
              className="flex-1 bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl shadow-md transition duration-200"
            >
              Add Food
            </button>

            <button
              type="reset"
              className="flex-1 bg-white border border-red-300 text-red-500 hover:bg-red-50 font-semibold py-3 rounded-xl transition duration-200"
            >
              Reset
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddFood;
