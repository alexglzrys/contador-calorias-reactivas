import { useEffect, useReducer } from "react";
import Form from "./componets/Form";
import {
  activityReducer,
  initActivityState,
  initialState,
  KEY_STORAGE,
} from "./reducers/activity-reducer";
import type { Activity } from "./types";
import ActivityList from "./componets/ActivityList";
import CalorieTracker from "./componets/CalorieTracker";

function CalorieTrackerApp() {
  // ? 4. El Hook useReducer
  // Conecta el reducer y el initialState dentro del componente, devolviendo el state actual y la función dispatch (disparador de acciones)
  // El tercer argumento le indica a React que el valor inicial se leé unicamente al montar el componente, siguientes renderizados se ignora
  const [state, dispatch] = useReducer(
    activityReducer,
    initialState,
    initActivityState,
  );

  useEffect(() => {
    try {
      localStorage.setItem(KEY_STORAGE, JSON.stringify(state.activities));
    } catch (error) {
      console.error("Error al guardar en localStorage", error);
    }
  }, [state.activities]);

  const handleSaveActivity = (activity: Activity) => {
    // ? 5. El Despachador (dispatch)
    // Encargado de enviar una acción al reducer, indicando su tipo y la data (opcional) para completar dicha acción
    dispatch({
      type: "save-activity",
      payload: { newActivity: activity },
    });
  };

  const handleSetActivityId = (id: Activity["id"]) => {
    dispatch({ type: "set-activity-id", payload: { id } });
  };

  const handleDeleteActivity = (id: Activity["id"]) => {
    if (window.confirm("¿Deseas eliminar esta actividad?")) {
      dispatch({ type: "delete-activity", payload: { id } });
    }
  };

  const selectedActivity = state.activities.find(
    (currentActivity) => currentActivity.id === state.activeId,
  );
  const canRestartApp = state.activities.length;

  return (
    <>
      <header className="bg-lime-600 py-3">
        <div className="max-w-4xl mx-auto flex justify-between">
          <h1 className="text-center text-lg font-bold text-white uppercase">
            Contador de Calorías
          </h1>
          <button
            className="uppercase text-white rounded-md bg-slate-800 p-2 text-sm font-bold cursor-pointer hover:bg-slate-950 disabled:opacity-10 disabled:cursor-auto"
            disabled={!canRestartApp}
            onClick={() => dispatch({ type: "restart-app" })}
          >
            Resetear App
          </button>
        </div>
      </header>

      <section className="bg-lime-500 py-20 px-5">
        <div className="max-w-4xl mx-auto">
          <Form
            key={state.activeId}
            selectedActivity={selectedActivity}
            onHandleSaveActivity={handleSaveActivity}
          />
        </div>
      </section>

      <section className="bg-gray-800 py-10">
        <div className="max-w-4xl mx-auto">
          <CalorieTracker activities={state.activities} />
        </div>
      </section>

      <section className="max-w-4xl mx-auto p-10">
        <ActivityList
          activities={state.activities}
          onHandleSetActivityId={handleSetActivityId}
          onHandleDeleteActivity={handleDeleteActivity}
        />
      </section>
    </>
  );
}

export default CalorieTrackerApp;
