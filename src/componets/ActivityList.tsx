import { PencilSquareIcon } from "@heroicons/react/24/outline";
import { categories } from "../data/categories";
import type { Activity } from "../types";
import { ArchiveBoxXMarkIcon } from "@heroicons/react/24/solid";

interface ActivityListProps {
  activities: Activity[];
  onHandleSetActivityId: (id: Activity["id"]) => void;
  onHandleDeleteActivity: (id: Activity["id"]) => void;
}

export default function ActivityList({
  activities,
  onHandleSetActivityId,
  onHandleDeleteActivity,
}: ActivityListProps) {
  // Obtener el nombre asociado al identificador de la categoría
  const categoryName = (category: Activity["category"]) =>
    categories.find((currentCategory) => currentCategory.id === category)
      ?.name ?? "";

  const isEmptyActivities = activities.length === 0;
  return (
    <>
      <h2 className="text-4xl font-bold text-slate-600 text-center">
        Comida y Actividades
      </h2>
      {isEmptyActivities ? (
        <p className="text-center mt-5">
          No hay actividades registradas en este momento...
        </p>
      ) : (
        activities.map((activity) => (
          <div
            key={activity.id}
            className="px-5 py-10 bg-white mt-5 flex justify-between items-center shadow"
          >
            <div className="space-y-2 relative">
              <p
                className={`absolute -top-8 -left-8 px-10 py-2 text-white uppercase font-bold ${activity.category === 1 ? "bg-lime-500" : "bg-orange-500"}`}
              >
                {categoryName(activity.category)}
              </p>
              <p className="text-2xl font-bold pt-5">{activity.name}</p>
              <p className="font-black text-4xl text-lime-500">
                {activity.calories} <span>Calorías</span>
              </p>
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                className="cursor-pointer"
                onClick={() => onHandleSetActivityId(activity.id)}
              >
                <PencilSquareIcon className="size-8" />
              </button>
              <button
                type="button"
                className="cursor-pointer"
                onClick={() => onHandleDeleteActivity(activity.id)}
              >
                <ArchiveBoxXMarkIcon className="size-8 text-red-500" />
              </button>
            </div>
          </div>
        ))
      )}
    </>
  );
}
