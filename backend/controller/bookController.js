import Book from "../model/bookmodel.js";

const handleBooksController = async (req, res) => {
  try {
    const body = req.body;
    if (
      !body.BookName ||
      !body.BookTitle ||
      !body.Author ||
      !body.SellingPrice
    ) {
      return res.status(400).json({
        message: "All fileds are Required",
        success: true,
      });
    }

    const bookAdd = await Book.create(body);

    if (bookAdd) {
      return res.status(201).json({
        message: "Data created Successfully",
        id: bookAdd._id,
        success: true,
      });
    }

    console.log("bookadd", bookAdd);
  } catch (error) {
    return res.status(500).json({
      message: "error",
      error,
      sucess: false,
    });
  }
};

export default handleBooksController;
