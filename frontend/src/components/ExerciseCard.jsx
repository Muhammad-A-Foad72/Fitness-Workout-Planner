import { memo } from "react";
import { Link } from "react-router-dom";
import Icon from "./Icon";
import { EQUIPMENT_ICON, capitalize } from "../utils";

export default memo(function ExerciseCard({ exercise, search, onEdit, onDelete, onQuick, saving }) {
  const { id, name, muscle, equipment, difficulty } = exercise;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
      <div className="grid h-35 place-items-center bg-primary-soft text-primary">
        {exercise.custom ? <Icon name={EQUIPMENT_ICON[equipment] ?? "mat"} className="size-12" /> :
          <img className="h-35 w-full bg-white object-contain" src={`${import.meta.env.BASE_URL}exercises/${id}1.webp`} alt={name} />}
      </div>
      <div className="flex flex-1 flex-col items-start gap-2 p-4">
        <h3 className="text-lg font-semibold">{name}</h3>
        <p className="text-sm text-ink-muted">
          {muscle} · {equipment}
        </p>
        <span className={`badge badge-${difficulty}`}>
          <span className="sr-only">Difficulty: </span>
          {capitalize(difficulty)}
        </span>
        <button type="button" className="btn btn-secondary mt-auto w-full" disabled={saving} onClick={() => onQuick(exercise)}>Add to routine</button>
        <div className="flex w-full items-center justify-between gap-2 pt-2">
          <Link to={{ pathname: `/exercises/${id}`, search }} className="link font-semibold">
            View details<span className="sr-only">: {name}</span>
          </Link>
          <div className="flex gap-1">
            <button type="button" disabled={saving} className="icon-btn" aria-label={`Edit ${name}`} onClick={() => onEdit(exercise)}>
              <Icon name="pencil" className="size-5" />
            </button>
            <button type="button" disabled={saving} className="icon-btn text-danger" aria-label={`Delete ${name}`} onClick={() => onDelete(exercise)}>
              <Icon name="trash" className="size-5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
});
