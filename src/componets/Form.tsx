import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { categories } from "../data/categories";
import type { Activity } from "../types";

// Estado inicial del formulario de actividades
const initialStateForm: Activity = {
  id: "",
  category: 1,
  name: "",
  calories: 0,
};
interface FormProps {
  onHandleSaveActivity: (activity: Activity) => void;
}
export default function Form({ onHandleSaveActivity }: FormProps) {
  // Estado local para el formularo
  const [activityForm, setActivityForm] = useState<Activity>(initialStateForm);

  // Manejador de cambios para los controles del formulario (campos controlados por estado)
  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    const { id, value } = e.target;
    const isNumeric = ["category", "calories"].includes(id);
    // Es más seguro porque garantiza que siempre estás leyendo el estado más reciente de React, evitando errores si ocurren múltiples actualizaciones muy rápido
    setActivityForm((prev) => {
      return {
        ...prev,
        [id]: isNumeric ? Number(value) : value,
      };
    });
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Asignar un id único a la nueva actividad
    onHandleSaveActivity({ ...activityForm, id: window.crypto.randomUUID() });
    setActivityForm(initialStateForm);
  };

  const isValidActivity =
    activityForm.name.trim() !== "" && activityForm.calories > 0;

  return (
    <form
      className="space-y-5 bg-white shadow p-10 rounded-lg"
      onSubmit={handleSubmit}
    >
      <div className="grid grid-cols-1 gap-3">
        <label htmlFor="category" className="font-bold">
          Categoría:
        </label>
        <select
          id="category"
          className="border border-slate-300 p-2 rounded-lg w-full bg-white"
          value={activityForm.category}
          onChange={handleChange}
        >
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 gap-3">
        <label htmlFor="name" className="font-bold">
          Actividad:
        </label>
        <input
          type="text"
          id="name"
          placeholder="Ej: Comida, Jugo de Naranja, Ensalada, Ejercicio, Pesas, Bicicleta"
          className="border border-slate-300 p-2 rounded-lg"
          value={activityForm.name}
          onChange={handleChange}
        />
      </div>

      <div className="grid grid-cols-1 gap-3">
        <label htmlFor="calories" className="font-bold">
          Calorías
        </label>
        <input
          type="number"
          id="calories"
          placeholder="Calorías. ej: 300 o 500"
          className="border border-slate-300 p-2 rounded-lg"
          value={activityForm.calories}
          onChange={handleChange}
        />
      </div>

      <input
        type="submit"
        className="bg-gray-800 hover:bg-gray-900 w-full font-bold uppercase text-white p-2 cursor-pointer disabled:opacity-50"
        value={
          activityForm.category === 1 ? "Guardar Comida" : "Guardar Ejercicio"
        }
        disabled={!isValidActivity}
      />
    </form>
  );
}
