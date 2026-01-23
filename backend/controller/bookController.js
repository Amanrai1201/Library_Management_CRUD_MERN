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

const handleBookListController = async (req, res) => {
  try {
    const booklist = await Book.find({});
    return res.status(200).json({
      message: "book list fetched successfully",
      success: true,
      Booklist: booklist,
    });
  } catch (error) {
    return res.status(400).json({
      message: error.message,
      success: false,
    });
  }
};

const handleDeleteBookController = async (req, res) => {
  try {
    const { id } = req.body;

    const deletedBook = await Book.findByIdAndDelete(id);

    if (!deletedBook) {
      return res.status(404).json({
        message: "Book not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Book deleted successfully",
      success: true,
    });
  } catch (error) {
    return res.status(500).json({
      message: "error.message",
      success: false,
    });
  }
};

const handleUpdateBookController = async (req, res) => {
  try {
    const body = req.body;
    const updating = await Book.updateOne({ _id: body?.id }, { $set: body });
    console.log("updating", updating);
  } catch (error) {
    return res.status(500).json({
      message: "error.message",
      success: false,
    });
  }
};

export {
  handleBooksController,
  handleBookListController,
  handleDeleteBookController,
  handleUpdateBookController,
};
