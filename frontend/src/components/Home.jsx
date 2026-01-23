import React, { useState } from "react";
import { baseURL } from "../axiosInstance.js";

const Home = () => {
  const [formData, setFormData] = useState({
    BookName: "",
    BookTitle: "",
    Author: "",
    SellingPrice: "",
    PublishDate: "",
  });

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  console.log("bookformdata", formData);

  const handleSubmit = async () => {
    try {
      if (
        !formData?.BookName ||
        !formData?.BookTitle ||
        !formData?.Author ||
        !formData?.SellingPrice
      ) {
        alert("All Fileds are Required!!");
      }
      const response = await baseURL.post("/addbook", formData);
      if (response?.data?.success) {
        setFormData({
          BookName: "",
          BookTitle: "",
          Author: "",
          SellingPrice: "",
          PublishDate: "",
        });
        alert(response?.data?.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div
      className="min-h[calc(100vh-60px)] 
    px-5 w-full my-8"
    >
      {/* form */}
      <div className="w-full grid grid-cols-5 gap-3">
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="Book Name" className="text-gray-950 font-medium">
            Book Name
          </label>
          <input
            type="text"
            name="BookName"
            value={formData.BookName}
            onChange={handleFormChange}
            placeholder="book Name"
            id=""
            className="border-2 border-gray-300 rounded-md text-gray-800 px-4"
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="Book Title" className="text-gray-950 font-medium">
            Book Title
          </label>
          <input
            type="text"
            placeholder="book Title"
            id=""
            className="border-2 border-gray-300 rounded-md text-gray-800 px-4"
            name="BookTitle"
            value={formData.BookTitle}
            onChange={handleFormChange}
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="Author" className="text-gray-950 font-medium">
            Author
          </label>
          <input
            type="text"
            name="Author"
            value={formData.Author}
            onChange={handleFormChange}
            placeholder="Author"
            id=""
            className="border-2 border-gray-300 rounded-md text-gray-800 px-4"
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="Selling price" className="text-gray-950 font-medium">
            Selling price
          </label>
          <input
            type="text"
            name="SellingPrice"
            value={formData.SellingPrice}
            onChange={handleFormChange}
            placeholder="Selling price"
            id=""
            className="border-2 border-gray-300 rounded-md text-gray-800 px-4"
          />
        </div>
        <div className="w-full flex flex-col gap-2">
          <label htmlFor="Publish Date " className="text-gray-950 font-medium">
            Publish Date
          </label>
          <input
            type="date"
            name="PublishDate"
            value={formData.PublishDate}
            onChange={handleFormChange}
            placeholder="Publish Date"
            id=""
            className="border-2 border-gray-300 rounded-md text-gray-800 px-4"
          />
        </div>
      </div>

      {/* button */}
      <div className="flex m-6 justify-end">
        <button
          className="bg-gray-700 text-white p-1 h-8 w-20 border-none rounded-md cursor-pointer"
          onClick={handleSubmit}
        >
          SUBMIT
        </button>
      </div>

      {/* table */}
      {/* <div className="w-full mt-10">
        <div className="w-full">
          <table className="bg-white divide-y divide-gray-200 w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="tracking-wider text-md text-gray-600">
                  BOOK NAME
                </th>
                <th className="tracking-wider text-md text-gray-600">
                  BOOK TITLE
                </th>
                <th className="tracking-wider text-md text-gray-600">AUTHOR</th>
                <th className="tracking-wider text-md text-gray-600">
                  SELLING PRICE
                </th>
                <th className="tracking-wider text-md text-gray-600">
                  PUBLISH DATE
                </th>
                <th className="tracking-wider text-md text-gray-600">ACTION</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>NAME</td>
                <td>NAME</td>
                <td>NAME</td>
                <td>NAME</td>
                <td>NAME</td>
                <td>NAME</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div> */}
      <div className="w-full mt-10">
        <div className="w-full overflow-x-auto rounded-xl border border-gray-200">
          <table className="w-full bg-white text-sm text-left text-gray-700">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 font-medium tracking-wide uppercase text-gray-500">
                  BOOK NAME
                </th>
                <th className="px-6 py-4 font-medium tracking-wide uppercase text-gray-500">
                  BOOK TITLE
                </th>
                <th className="px-6 py-4 font-medium tracking-wide uppercase text-gray-500">
                  AUTHOR
                </th>
                <th className="px-6 py-4 font-medium tracking-wide uppercase text-gray-500">
                  SELLING PRICE
                </th>
                <th className="px-6 py-4 font-medium tracking-wide uppercase text-gray-500">
                  PUBLISH DATE
                </th>
                <th className="px-6 py-4 font-medium tracking-wide uppercase text-gray-500 text-center">
                  ACTION
                </th>
              </tr>
            </thead>

            <tbody className="divide-y divide-gray-100">
              <tr className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium text-gray-800">NAME</td>
                <td className="px-6 py-4">NAME</td>
                <td className="px-6 py-4">NAME</td>
                <td className="px-6 py-4">NAME</td>
                <td className="px-6 py-4">NAME</td>
                <td className="px-6 py-4 text-center text-indigo-600 hover:text-indigo-800 cursor-pointer">
                  NAME
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Home;
