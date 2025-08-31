import { Meal } from "@/types/meals";
import MealItem from "./meal-item";
import classes from "./meals-grid.module.css";

export default function MealsGrid({ meals }: { meals: Meal[] }) {
  return (
    <div>
      <ul className={classes.meals}>
        {meals.map((meal) => (
          <li key={meal.slug}>
            <MealItem meal={meal} />
          </li>
        ))}
      </ul>
    </div>
  );
}
