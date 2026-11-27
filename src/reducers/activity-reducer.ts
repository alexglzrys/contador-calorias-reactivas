import type { Activity } from "../types";

export const KEY_STORAGE = "activities";

const getLocalStorage = (): Activity[] => {
  try {
    const savedActivities = localStorage.getItem(KEY_STORAGE);
    if (!savedActivities) return [];

    const parsed = JSON.parse(savedActivities);
    return Array.isArray(parsed) ? parsed : [];
  } catch (error) {
    console.error("Error al leer desde localStorage", error);
    return [];
  }
};

// ? 1. Estado inicial (initialState)
// Definir los datos (state) que gestionará el reducer, así como sus valores iniciales
export type ActivityState = {
  activities: Activity[];
  activeId: Activity["id"];
};
export const initialState: ActivityState = {
  activities: [],
  activeId: "",
};

// Función inicializadora para el 3er argumento del reducer
// Calcular el estado inicial de forma "perezosa" (lazy initialization) justo en el momento en que el componente se monta por primera vez.
// Cuando React monta CalorieTrackerApp por primera vez, toma el segundo argumento (initialState) y se lo pasa automáticamente como parámetro (initial) a la tercera función (initActivityState) y procede a ejecutarla.
export const initActivityState = (initial: ActivityState): ActivityState => ({
  ...initial,
  activities: getLocalStorage(),
});

// ? 2. Las Acciones (actions)
// Definir las diferentes acciones que pueden pasar en la aplicación y que datos extra se necesitan para que estas acciones ocurran
export type ActivityActions =
  | {
      type: "save-activity";
      payload: { newActivity: Activity };
    }
  | { type: "set-activity-id"; payload: { id: Activity["id"] } }
  | { type: "delete-activity"; payload: { id: Activity["id"] } }
  | { type: "restart-app" };

// ? 3. Función reductora (reducer)
// Función pura que recibe el state actual y la action disparada. Evalua el type y siempre debe retornar el nuevo estado sin mutar el anterior
export const activityReducer = (
  state: ActivityState = initialState,
  action: ActivityActions,
): ActivityState => {
  if (action.type === "save-activity") {
    // Lógica para guardar una actividad
    let updatedActivities: Activity[];

    if (state.activeId) {
      // Edición
      updatedActivities = state.activities.map((currentActivity) =>
        currentActivity.id === state.activeId
          ? action.payload.newActivity
          : currentActivity,
      );
    } else {
      // Creación
      updatedActivities = [...state.activities, action.payload.newActivity];
    }
    return {
      ...state,
      activities: updatedActivities,
      activeId: "",
    };
  }

  if (action.type === "set-activity-id") {
    // Lógica para establecer el id de la actividad a editar
    return {
      ...state,
      activeId: action.payload.id,
    };
  }

  if (action.type === "delete-activity") {
    // Lógica para eliminar una actividad por su ID
    return {
      ...state,
      activities: state.activities.filter(
        (activity) => activity.id !== action.payload.id,
      ),
    };
  }

  if (action.type === "restart-app") {
    // Lógica para resetear la aplicación y las actividades previamente almacenadas
    return initialState;
  }

  return state;
};
