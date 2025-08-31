import mongoose from "mongoose";

const BlogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please add title "],
    },
    description: {
      type: String,
      required: [true, "Please add the description"],
    },
    category: {
      type: String,
      required: [true, "Please add the category"],
    },
    url: {
      type: String,
      validate: {
        validator: function (v: string) {
          // Remove quotes if present
          const url = v.replace(/^"|"$/g, "");
          return /^(ftp|http|https):\/\/[^ "]+$/.test(url);
        },
        message: (props: any) => `${props.value} is not a valid URL!`,
      },
    },

    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model("Blogs", BlogSchema);
