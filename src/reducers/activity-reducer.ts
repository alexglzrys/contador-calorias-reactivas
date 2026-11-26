import type { Activity } from "../types";

// ? 1. Estado inicial (initialState)
// Definir los datos (state) que gestionará el reducer, así como sus valores iniciales
type ActivityState = {
  activities: Activity[];
};
export const initialState: ActivityState = {
  activities: [],
};

// ? 2. Las Acciones (actions)
// Definir las diferentes acciones que pueden pasar en la aplicación y que datos extra se necesitan para que estas acciones ocurran
export type ActivityActions = {
  type: "save-activity";
  payload: { newActivity: Activity };
};

// ? 3. Función reductora (reducer)
// Función pura que recibe el state actual y la action disparada. Evalua el type y siempre debe retornar el nuevo estado sin mutar el anterior
export const activityReducer = (
  state: ActivityState = initialState,
  action: ActivityActions,
) => {
  if (action.type === "save-activity") {
    // Lógica para guardar una actividad
    return {
      ...state,
      activities: [...state.activities, action.payload.newActivity],
    };
  }

  return state;
};
