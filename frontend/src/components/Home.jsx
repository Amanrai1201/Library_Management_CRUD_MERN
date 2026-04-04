import React, { useEffect, useState } from "react";
import { BaseURL } from "../axiosInstance.js";
import { MdDelete } from "react-icons/md";
import { FaPen } from "react-icons/fa";
import Navbar from "./Navbar.jsx";

const Home = () => {
  const [formData, setFormData] = useState({
    BookName: "",
    BookTitle: "",
    Author: "",
    SellingPrice: "",
    PublishDate: "",
    id: "",
  });

  const [isUpdating, setisUpdating] = useState(false);

  const handleFormChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // console.log("bookformdata", formData);

  const handleSubmit = async () => {
    try {
      if (!isUpdating) {
        if (
          !formData?.BookName ||
          !formData?.BookTitle ||
          !formData?.Author ||
          !formData?.SellingPrice
        ) {
          alert("All Fileds are Required!!");
        }
        const response = await BaseURL.post("/addbook", formData);
        if (response?.data?.success) {
          setFormData({
            BookName: "",
            BookTitle: "",
            Author: "",
            SellingPrice: "",
            PublishDate: "",
            id: "",
          });
          fetchbooklist();
          alert(response?.data?.message);
        }
      } else {
        const response = await BaseURL.put("/updatebook", formData);
        if (response?.data?.success) {
          fetchbooklist();
          setFormData({
            BookName: "",
            BookTitle: "",
            Author: "",
            SellingPrice: "",
            PublishDate: "",
            id: "",
          });
          isUpdating(false);
          console.log("updated successfully");
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const [booklist, setbooklist] = useState([]);

  const fetchbooklist = async () => {
    try {
      const { data } = await BaseURL.get("/booklists");
      setbooklist(data?.Booklist);
      // console.log(data);
    } catch (error) {
      console.log(error);
    }
  };

  const deletebook = async (id) => {
    console.log("Deleting:", id);
    try {
      const { response } = await BaseURL.post("/deletebook", {
        id: id,
      });
      if (!response?.data?.success) {
        console.log("Book Deleted Successfully!!");
        fetchbooklist();
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleUpdateBook = (data) => {
    setFormData({
      BookName: data?.BookName,
      BookTitle: data?.BookTitle,
      Author: data?.Author,
      SellingPrice: data?.SellingPrice,
      PublishDate: data?.PublishDate,
      id: data?._id,
    });
    setisUpdating(true);
  };

  useEffect(() => {
    fetchbooklist();
  }, []);

  return (
    <>
      <Navbar></Navbar>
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
            <label
              htmlFor="Selling price"
              className="text-gray-950 font-medium"
            >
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
            <label
              htmlFor="Publish Date "
              className="text-gray-950 font-medium"
            >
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
                {booklist.map((book, index) => (
                  <tr
                    key={book._id || index}
                    className="hover:bg-gray-50 transition"
                  >
                    <td className="px-6 py-4 font-medium text-gray-800">
                      {book.BookName}
                    </td>
                    <td className="px-6 py-4">{book.BookTitle}</td>
                    <td className="px-6 py-4">{book.Author}</td>
                    <td className="px-6 py-4">₹{book.SellingPrice}</td>
                    <td className="px-6 py-4">
                      {new Date(book.PublishDate).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      {/* <button className="text-indigo-600 hover:text-indigo-800">
                      <MdDelete />
                      <FaPen />
                    </button> */}
                      <div className="flex items-center gap-4">
                        <button
                          className="p-2 rounded-full text-indigo-600 hover:bg-indigo-100 hover:text-indigo-800 transition"
                          onClick={() => handleUpdateBook(book)}
                        >
                          <FaPen className="text-lg" />
                        </button>

                        <button
                          className="p-2 rounded-full text-red-600 hover:bg-red-100 hover:text-red-700 transition"
                          onClick={() => {
                            deletebook(book._id);
                          }}
                        >
                          <MdDelete className="text-xl" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
