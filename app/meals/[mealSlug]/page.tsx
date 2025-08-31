import Image from "next/image";

import { getMealBySlug } from "@/lib/meals";
import { Meal } from "@/types/meals";
import { notFound } from "next/navigation";
import classes from "./page.module.css";

export async function generateMetadata({
  params,
}: {
  params: { mealSlug: string };
}) {
  const meal: Meal = (await getMealBySlug(params?.mealSlug)) as Meal;
  if (!meal) {
    notFound();
  }

  return {
    title: meal?.title,
    description: meal?.summary,
  };
}

export default async function MealDetailPage({
  params,
}: {
  params: { mealSlug: string };
}) {
  const meal: Meal = (await getMealBySlug(params.mealSlug)) as Meal;
  if (!meal) {
    notFound();
  }

  const { title, image, creator, summary, instructions, creator_email } = meal;

  return (
    <>
      <header className={classes.header}>
        <div className={classes.image}>
          <Image src={image} alt={title} fill />
        </div>
        <div className={classes.headerText}>
          <h1>{title}</h1>
          <p className={classes.creator}>
            by <a href={`mailto:${creator_email}`}>{creator}</a>
          </p>
          <p className={classes.summary}>{summary}</p>
        </div>
      </header>
      <main>
        <p
          className={classes.instructions}
          dangerouslySetInnerHTML={{
            __html: instructions.replace(/\n/g, "<br/>"),
          }}
        ></p>
      </main>
    </>
  );
}
