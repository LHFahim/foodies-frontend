import MealsGrid from "@/components/meals/meals-grid";
import { getMeals } from "@/lib/meals";
import { Meal } from "@/types/meals";
import Link from "next/link";
import { Suspense } from "react";
import classes from "./page.module.css";

export const metadata = {
  title: "All Meals",
  description: "Browse the collection of delicious meals",
};

async function Meals() {
  const meals: Meal[] = (await getMeals()) as Meal[];
  return <MealsGrid meals={meals} />;
}

export default async function MealsPage() {
  return (
    <>
      <header className={classes.header}>
        <h1>
          Delicious meals, created{" "}
          <span className={classes.highlight}>by you</span>
        </h1>
        <p>
          Choose your favorite recipes from our selection. Is is easy and fun!
        </p>
        <p className={classes.cta}>
          <Link href="/meals/share">Share your favorite recipes</Link>
        </p>
      </header>
      <main>
        <Suspense
          fallback={<p className={classes.loading}>Fetching meals...</p>}
        >
          <Meals />
        </Suspense>
      </main>
    </>
  );
}
