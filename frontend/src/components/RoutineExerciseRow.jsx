import Icon from "./Icon";
import InputField from "./InputField";

export default function RoutineExerciseRow({ item, exercise, index, count, errors = {}, onChange, onMove, onRemove }) {
  const name = exercise?.name ?? "Unknown exercise";
  const move = "btn btn-secondary @2xl:size-11 @2xl:border-0 @2xl:bg-transparent @2xl:px-0 @2xl:hover:bg-surface-muted";

  return (
    <li className="grid grid-cols-[auto_1fr_auto] items-start gap-3 rounded-xl border border-line bg-surface p-4 @2xl:flex @2xl:gap-4">
      <span className="grid size-8 place-items-center rounded-full bg-primary-soft text-sm font-medium text-primary" aria-hidden="true">
        {index + 1}
      </span>
      <div className="min-w-0 self-center @2xl:flex-1">
        <p className="font-medium">{name}</p>
        {exercise && <p className="text-sm text-ink-muted">{exercise.muscle} · {exercise.equipment}</p>}
      </div>
      <div className="col-span-full grid grid-cols-3 gap-3 @2xl:flex @2xl:gap-4">
        <div className="@2xl:w-28">
          <InputField id={`sets-${item.key}`} label="Sets" type="number" min="1" max="10" value={item.sets} error={errors.sets} onChange={(e) => onChange(item.key, "sets", e.target.value)} />
        </div>
        <div className="@2xl:w-28">
          <InputField id={`reps-${item.key}`} label="Reps" type="number" min="1" max="100" value={item.reps} error={errors.reps} onChange={(e) => onChange(item.key, "reps", e.target.value)} />
        </div>
        <div className="@2xl:w-32">
          <InputField id={`rest-${item.key}`} label="Rest (s)" type="number" min="0" max="300" step="15" value={item.rest} error={errors.rest} onChange={(e) => onChange(item.key, "rest", e.target.value)} />
        </div>
      </div>
      <div className="col-span-full grid gap-3 @2xs:grid-cols-2 @2xl:flex @2xl:gap-1 @2xl:self-end">
        <button type="button" className={move} disabled={index === 0} onClick={() => onMove(item.key, -1)}>
          <Icon name="arrow-up" className="size-5" />
          <span className="@2xl:sr-only">Move up</span>
          <span className="sr-only"> {name}</span>
        </button>
        <button type="button" className={move} disabled={index === count - 1} onClick={() => onMove(item.key, 1)}>
          <Icon name="arrow-down" className="size-5" />
          <span className="@2xl:sr-only">Move down</span>
          <span className="sr-only"> {name}</span>
        </button>
      </div>
      <button type="button" className="icon-btn col-start-3 row-start-1 text-danger @2xl:self-end" aria-label={`Remove ${name}`} onClick={() => onRemove(item.key)}>
        <Icon name="trash" className="size-5" />
      </button>
    </li>
  );
}
