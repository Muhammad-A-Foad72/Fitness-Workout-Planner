import { useEffect, useState } from "react";
import Loading from "../components/Loading";
import { requestExercises } from "../services/exercises";
import { Link, useLocation, useParams } from "react-router-dom";
import AddToRoutineForm from "../components/AddToRoutineForm";
import Button from "../components/Button";
import Icon from "../components/Icon";
import Modal from "../components/Modal";
import StickyBar from "../components/StickyBar";
import { useLibrary } from "../context/Library";
import { EQUIPMENT_ICON, capitalize } from "../utils";

export default function ExerciseDetail() {
  const { id } = useParams();
  return <Detail key={id} id={id} />;
}

function Detail({ id }) {
  const { search } = useLocation();
  const libraryLink = { pathname: "/exercises", search };
  const { exercises, routines, addToRoutine } = useLibrary();
  const [modalOpen, setModalOpen] = useState(false);
  const [added, setAdded] = useState("");

  const [exercise, setExercise] = useState();
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    if (failed) return;
    let active = true;
    requestExercises("GET", id).then(item => {
      if (active) setExercise(item);
    }).catch(() => {
      if (active) setFailed(true);
    });
    return () => { active = false; };
  }, [id, failed]);

  if (failed) return <p role="alert">Could not load this exercise. <Button onClick={() => setFailed(false)}>Retry</Button></p>;
  if (exercise === undefined) return <Loading />;

  if (!exercise) {
    return (
      <div className="flex flex-col items-start gap-4">
        <h1 className="page-title">Exercise not found</h1>
        <p className="text-ink-muted">There is no exercise called &ldquo;{id}&rdquo; in the library.</p>
        <Button to={libraryLink} variant="secondary">Back to the library</Button>
      </div>
    );
  }

  const related = exercises
    .filter((item) => item.id !== exercise.id && (item.muscle === exercise.muscle || item.equipment === exercise.equipment))
    .slice(0, 3);

  function save(values) {
    addToRoutine(id, values);
    setAdded(routines.find(r => r.id === values.routineId).name);
    setModalOpen(false);
  }

  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-2 text-sm">
          <li><Link to={libraryLink} className="link">Exercise library</Link></li>
          <li className="flex items-center gap-2">
            <Icon name="chevron-right" className="size-4 text-ink-muted" />
            <span className="font-medium text-ink-muted" aria-current="page">{exercise.name}</span>
          </li>
        </ol>
      </nav>

      <div className="flex flex-col gap-3">
        <h1 className="page-title">{exercise.name}</h1>
        <ul className="flex flex-wrap gap-2">
          <li className="badge badge-primary"><span className="sr-only">Muscle group: </span>{exercise.muscle}</li>
          <li className="badge badge-neutral"><span className="sr-only">Equipment: </span>{exercise.equipment}</li>
          <li className={`badge badge-${exercise.difficulty}`}><span className="sr-only">Difficulty: </span>{capitalize(exercise.difficulty)}</li>
        </ul>
        {added && (
          <p className="flex items-center gap-2 font-medium text-success" role="status">
            <Icon name="check" className="size-5" />
            Added to {added}.{" "}
            <Link to="/routines/new" className="link">View routines</Link>
          </p>
        )}
      </div>

      <div className="flex flex-col gap-4 xl:flex-row xl:items-start xl:gap-6">
        <div className="flex min-w-0 flex-1 flex-col gap-4 xl:gap-6">
          <figure className="card p-3 pb-4">
            {exercise.custom ? <div className="grid h-50 place-items-center rounded-xl bg-surface-muted">
              <Icon name={EQUIPMENT_ICON[exercise.equipment] ?? "mat"} className="size-16 text-ink-muted" />
            </div> : <div className="grid grid-cols-2 overflow-hidden rounded-xl bg-white">
              {[0, 1].map(frame => <img key={frame} src={`${import.meta.env.BASE_URL}exercises/${id}${frame}.webp`}
                className="h-full w-full object-contain" alt={`${exercise.name}, position ${frame + 1}`} />)}
            </div>}
            <figcaption className="mt-3 px-1 text-sm text-ink-muted">
              {exercise.custom ? exercise.equipment : "Movement preview ? Free Exercise DB"}
            </figcaption>
          </figure>

          <section className="card" aria-labelledby="steps-title">
            <h2 id="steps-title" className="section-title">How to do it</h2>
            {exercise.steps.length === 0 ? (
              <p className="mt-4 text-ink-muted">No steps have been written for this exercise yet.</p>
            ) : (
              <ol className="mt-4 flex flex-col gap-4">
                {exercise.steps.map((step, index) => (
                  <li key={step} className="flex gap-3">
                    <span className="grid size-7 shrink-0 place-items-center rounded-full bg-primary-soft text-sm font-medium text-primary" aria-hidden="true">
                      {index + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            )}
          </section>

          {exercise.safety.length > 0 && (
            <section className="rounded-2xl bg-accent-soft p-4 md:p-6" aria-labelledby="safety-title">
              <div className="flex items-center gap-2">
                <Icon name="triangle-alert" className="text-accent" />
                <h2 id="safety-title" className="text-lg font-semibold">Safety tips</h2>
              </div>
              <ul className="mt-3 flex flex-col gap-3">
                {exercise.safety.map((tip) => (
                  <li key={tip} className="flex gap-3">
                    <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
                    {tip}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <div className="flex flex-col gap-4 xl:sticky xl:top-8 xl:w-90 xl:shrink-0 xl:gap-6">
          <section className="card flex flex-col gap-4" aria-labelledby="muscles-title">
            <h2 id="muscles-title" className="text-lg font-semibold">Target muscles</h2>
            <div>
              <h3 className="text-sm font-medium text-ink-muted">Primary</h3>
              <ul className="mt-2 flex flex-wrap gap-2">
                {exercise.primaryMuscles.map((muscle) => (
                  <li key={muscle} className="badge badge-primary">{muscle}</li>
                ))}
              </ul>
            </div>
            {exercise.secondaryMuscles.length > 0 && (
              <div>
                <h3 className="text-sm font-medium text-ink-muted">Secondary</h3>
                <ul className="mt-2 flex flex-wrap gap-2">
                  {exercise.secondaryMuscles.map((muscle) => (
                    <li key={muscle} className="badge badge-neutral">{muscle}</li>
                  ))}
                </ul>
              </div>
            )}
            <dl className="flex flex-col gap-4 border-t border-line pt-4">
              <div className="flex items-center justify-between gap-3"><dt className="text-ink-muted">Equipment</dt><dd className="font-medium">{exercise.equipment}</dd></div>
              <div className="flex items-center justify-between gap-3"><dt className="text-ink-muted">Difficulty</dt><dd className="font-medium">{capitalize(exercise.difficulty)}</dd></div>
              <div className="flex items-center justify-between gap-3"><dt className="text-ink-muted">Typical sets</dt><dd className="font-medium">{exercise.typicalSets}</dd></div>
            </dl>
            <Button icon="plus" className="hidden w-full xl:flex" onClick={() => setModalOpen(true)}>Add to routine</Button>
          </section>

          {related.length > 0 && (
            <section className="card" aria-labelledby="related-title">
              <h2 id="related-title" className="text-lg font-semibold">Related exercises</h2>
              <ul className="mt-2 flex flex-col">
                {related.map((item) => (
                  <li key={item.id}>
                    <Link to={{ pathname: `/exercises/${item.id}`, search }} className="flex items-center gap-3 rounded-lg py-2 hover:bg-surface-muted">
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-soft text-primary">
                        <Icon name={EQUIPMENT_ICON[item.equipment] ?? "mat"} className="size-5" />
                      </span>
                      <span className="flex-1">
                        <span className="block font-medium">{item.name}</span>
                        <span className="block text-sm text-ink-muted">{item.muscle} · {item.equipment}</span>
                      </span>
                      <Icon name="chevron-right" className="size-5 text-ink-muted" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      <StickyBar>
        <Button icon="plus" className="w-full" onClick={() => setModalOpen(true)}>Add to routine</Button>
      </StickyBar>

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={`Add ${exercise.name} to a routine`}>
        <AddToRoutineForm routines={routines} onSubmit={save} onCancel={() => setModalOpen(false)} />
      </Modal>
    </>
  );
}
