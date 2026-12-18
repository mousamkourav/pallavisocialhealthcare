import mongoose from "mongoose";

const { Schema, model, models } = mongoose;
const m = (name, schema) => models[name] || model(name, schema);

/** Site-wide settings and the fixed pages are stored as one document each, keyed by `key`. */
export const Content = m(
  "Content",
  new Schema({ key: { type: String, unique: true, required: true }, data: { type: Schema.Types.Mixed, default: {} } }, { timestamps: true, minimize: false })
);

const imageSchema = new Schema({ url: String, caption: String }, { _id: false });

export const Event = m(
  "Event",
  new Schema(
    {
      title: { type: String, required: true, trim: true },
      slug: { type: String, required: true, unique: true, index: true },
      startDate: { type: Date, required: true, index: true },
      endDate: Date,
      time: String,
      location: String,
      summary: String,
      highlights: [String],
      body: String,
      coverImage: String,
      images: [imageSchema],
      published: { type: Boolean, default: true },
    },
    { timestamps: true }
  )
);

export const Post = m(
  "Post",
  new Schema(
    {
      title: { type: String, required: true, trim: true },
      slug: { type: String, required: true, unique: true, index: true },
      excerpt: String,
      body: String,
      coverImage: String,
      author: { type: String, default: "Pallavi Social Health Care Society" },
      publishedAt: { type: Date, default: Date.now, index: true },
      published: { type: Boolean, default: true },
      seoTitle: String,
      seoDescription: String,
    },
    { timestamps: true }
  )
);

/** Free-form pages: policies, programme pages, anything else. Served at /<slug>. */
export const Page = m(
  "Page",
  new Schema(
    {
      title: { type: String, required: true, trim: true },
      slug: { type: String, required: true, unique: true, index: true },
      heroImage: String,
      body: String,
      published: { type: Boolean, default: false },
      seoDescription: String,
    },
    { timestamps: true }
  )
);

export const GalleryItem = m(
  "GalleryItem",
  new Schema(
    {
      url: { type: String, required: true },
      caption: String,
      album: { type: String, index: true },
      order: { type: Number, default: 0, index: true },
    },
    { timestamps: true }
  )
);

export const Media = m(
  "Media",
  new Schema(
    { url: { type: String, required: true }, pathname: String, filename: String, contentType: String, size: Number, storage: String },
    { timestamps: true }
  )
);

export const Enquiry = m(
  "Enquiry",
  new Schema({ name: String, email: String, phone: String, message: String, read: { type: Boolean, default: false } }, { timestamps: true })
);

export const Subscriber = m(
  "Subscriber",
  new Schema({ email: { type: String, unique: true, lowercase: true, trim: true } }, { timestamps: true })
);

export const User = m(
  "User",
  new Schema(
    {
      email: { type: String, unique: true, required: true, lowercase: true, trim: true },
      name: String,
      passwordHash: { type: String, required: true },
    },
    { timestamps: true }
  )
);
