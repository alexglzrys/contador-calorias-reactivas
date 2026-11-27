import type { Activity } from "../types";
import CalorieDisplay from "./CalorieDisplay";

interface CalorieTrackerProps {
  activities: Activity[];
}

export default function CalorieTracker({ activities }: CalorieTrackerProps) {
  // Calculos derivados para determinar el total de calorías consumidas, quemadas y el respectivo diferencial
  const caloriesConsumed = activities.reduce(
    (total, activity) =>
      activity.category === 1 ? total + activity.calories : total,
    0,
  );

  const caloriesBurned = activities.reduce(
    (total, activity) =>
      activity.category === 2 ? total + activity.calories : total,
    0,
  );

  const netCalories = caloriesConsumed - caloriesBurned;

  return (
    <>
      <h2 className="text-4xl font-black text-white text-center">
        Resumen de Calorías
      </h2>
      <div className="flex flex-col items-center md:flex-row md:justify-between gap-5 mt-10">
        <CalorieDisplay
          calories={caloriesConsumed}
          text="Consumidas"
          color="text-lime-500"
        />
        <CalorieDisplay
          calories={netCalories}
          text="Diferencia"
          color="text-white"
        />
        <CalorieDisplay
          calories={caloriesBurned}
          text="Quemadas"
          color="text-orange-500"
        />
      </div>
    </>
  );
}
