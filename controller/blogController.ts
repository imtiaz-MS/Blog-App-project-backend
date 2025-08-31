import expressAsyncHandler from "express-async-handler";
import Blogs from "../models/blogsModel";
import { Request, Response } from "express";

interface CustomRequest extends Request {
  user?: {
    id: string;
    phone: string;
    name?: string;
  };
}

//get all blogs
export const getBlogs = expressAsyncHandler(
  async (req: Request, res: Response) => {
    const blogs = await Blogs.find().sort({ createdAt: 1 });
    res.status(200).json(blogs);
  }
);

//get singleBlog
export const getSingleBlog = expressAsyncHandler(async (req, res) => {
  const blog = await Blogs.findById(req.params.id);
  res.status(200).json(blog);
});

// myBlog
export const myBlogs = expressAsyncHandler(
  async (req: CustomRequest, res: Response) => {
    const myBlogs = await Blogs.find({ author: req.user?.id });
    res.status(200).json(myBlogs);
  }
);

//add blogs
export const addBlog = expressAsyncHandler(
  async (req: CustomRequest, res: Response) => {
    console.log("Hello ?????????????");
    const { title, description, category, url } = req.body;
    if (!req.user) {
      res.status(401);
      throw new Error("User not authenticated");
    }

    const userId = req.user.id;
    console.log("Check UserId For Blog author>>", userId);
    if (!title || !description || !category) {
      res.status(400);
      throw new Error("All fields are mandatory");
    }

    const blogs = await Blogs.create({
      title,
      description,
      category,
      url,
      author: userId,
    });
    console.log("Blog Added Successfully >>", blogs);
    res.status(201).json(blogs);
  }
);
//deleteBlog
export const deleteBlog = expressAsyncHandler(async (req, res) => {
  const deleteItem = await Blogs.findByIdAndDelete(req.params.id);
  console.log("deleteItem>>", deleteItem);
  if (!deleteItem) {
    res.status(404);
    throw new Error("Budget is not found");
  }
  res.json(deleteItem);
});

//update blog
export const updateBlog = expressAsyncHandler(async (req, res) => {
  const updatetedItem = await Blogs.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  console.log("updatetedItem>>", updatetedItem);
  if (!updatetedItem) {
    res.status(404);
    throw new Error("Blog is not found");
  }
  res.json(updatetedItem);
});
