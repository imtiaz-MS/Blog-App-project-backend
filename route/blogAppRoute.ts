import express from "express";
import {
  getBlogs,
  addBlog,
  myBlogs,
  deleteBlog,
  updateBlog,
  getSingleBlog,
} from "../controller/blogController";
import { validToken } from "../middleware/validToken";
import { get } from "mongoose";

const blogsRouter = express.Router();

blogsRouter.route("/blogs").get(getBlogs).post(validToken, addBlog);
blogsRouter.route("/myblogs").get(validToken, myBlogs);
blogsRouter
  .route("/blogs/:id")
  .delete(validToken, deleteBlog)
  .patch(validToken, updateBlog)
  .get(getSingleBlog);

export default blogsRouter;
