// import { Meal } from "@/types/meals";
// import Database from "better-sqlite3";
// import fs from "node:fs";
// import slugify from "slugify";
// import xss from "xss";

// import path from "node:path";

// const db = new Database("meals.db");

import Database from "better-sqlite3";
import { promises as fs } from "node:fs"; // <-- promises API
import path from "node:path";
import slugify from "slugify";
import xss from "xss";
const db = new Database("meals.db");

export async function getMeals() {
  // await new Promise((resolve) => setTimeout(resolve, 5000));

  // throw new Error("Failed to fetch meals");

  return db.prepare("SELECT * FROM meals").all();
}

export async function getMealBySlug(slug: string) {
  // await new Promise((resolve) => setTimeout(resolve, 5000));

  // throw new Error("Failed to fetch meal");

  return db.prepare("SELECT * FROM meals WHERE slug = ?").get(slug);
}

type MealInput = {
  title: string;
  image: File | string; // file from formData OR base64/path
  summary: string;
  instructions: string;
  creator: string;
  creator_email: string;
};

export const saveMeal = async (meal: MealInput) => {
  const slug = slugify(meal.title, { lower: true, strict: true });
  const safeInstructions = xss(meal.instructions);

  // figure out extension
  let extension = "jpg";
  if (meal.image instanceof File) {
    const type = meal.image.type.split("/")[1];
    if (type) extension = type.toLowerCase();
  }

  const filename = `${slug}.${extension}`;
  const imagesDir = path.join(process.cwd(), "public", "images");
  await fs.mkdir(imagesDir, { recursive: true });
  const imagePath = path.join(imagesDir, filename);

  // handle file upload
  if (meal.image instanceof File) {
    const buffer = Buffer.from(await meal.image.arrayBuffer());
    await fs.writeFile(imagePath, buffer);
  } else if (typeof meal.image === "string") {
    // base64 support
    if (meal.image.startsWith("data:image/")) {
      const base64 = meal.image.replace(
        /^data:image\/[a-zA-Z0-9+.-]+;base64,/,
        ""
      );
      await fs.writeFile(imagePath, Buffer.from(base64, "base64"));
    }
  }

  const publicImagePath = `/images/${filename}`;

  db.prepare(
    `INSERT INTO meals (slug, title, image, summary, instructions, creator, creator_email)
     VALUES (?, ?, ?, ?, ?, ?, ?)`
  ).run(
    slug,
    meal.title,
    publicImagePath,
    meal.summary,
    safeInstructions,
    meal.creator,
    meal.creator_email
  );
};
