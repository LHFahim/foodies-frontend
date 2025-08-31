"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { saveMeal } from "./meals";

const isInvalidText = (text: string) => {
  return text.trim().length === 0;
};

export const shareMeal = async (prevState: unknown, formData: FormData) => {
  const meal = {
    title: formData.get("title")?.toString() || "",
    summary: formData.get("summary")?.toString() || "",
    instructions: formData.get("instructions")?.toString() || "",
    image: formData.get("image")?.toString() || "",
    creator: formData.get("name")?.toString() || "",
    creator_email: formData.get("email")?.toString() || "",
  };

  if (
    isInvalidText(meal.title) ||
    isInvalidText(meal.summary) ||
    isInvalidText(meal.instructions) ||
    isInvalidText(meal.creator) ||
    isInvalidText(meal.creator_email) ||
    !meal.creator_email.includes("@") ||
    !meal.image
  ) {
    return {
      // status: 400,
      message: "Invalid input",
    };
    // throw new Error("Invalid input");
  }

  await saveMeal(meal);

  // this is to revalidate the cache as new content is not displayed
  revalidatePath("/meals");

  redirect("/meals");
};
