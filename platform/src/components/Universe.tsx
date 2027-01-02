import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { useEffect, useMemo, useState } from "react";
import { useReducedMotionPref } from "../lib/motion";
import { lessonCount, lessonUrl, search, type Course, type Universe as Data } from "../lib/universe";
import Canvas3D from "./Canvas3D";
import Galaxy from "./Galaxy";

// the address holds what's open (#chemistry/u02), so a place in the universe can be shared and Back works
const readHash = () => { const [slug = "", unit = ""] = location.hash.slice(1).split("/"); return { slug, unit }; };

export default function Universe() {
  const [data, setData] = useState<Data | null>(null);
  const [failed, setFailed] = useState(false);
  const [at, setAt] = useState({ slug: "", unit: "" });
  const [query, setQuery] = useState("");
  const still = useReducedMotionPref();

  const load = () => {
    setFailed(false);
    fetch(`${import.meta.env.BASE_URL.replace(/\/?$/, "/")}data/universe.json`)
      .then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then(setData, () => setFailed(true));
  };
  useEffect(() => {
    load();
    const on = () => setAt(readHash());
    on();
    addEventListener("hashchange", on);
    return () => removeEventListener("hashchange", on);
  }, []);

  const course = data?.courses.find((c) => c.slug === at.slug) ?? null;
  const unit = course?.units.find((u) => u.id === at.unit) ?? null;
  const hits = useMemo(() => (data ? search(data, query) : []), [data, query]);
  const go = (slug: string, u = "") => { location.hash = u ? `${slug}/${u}` : slug; setQuery(""); };
  const open = (c: Course) => go(c.slug);

  if (!data) return (
    <div role="status" className="grid h-full place-items-center text-white/70">
      {failed ? <p>The universe didn't load. Check your connection. <button type="button" onClick={load} className="underline">Try again</button></p> : <p>Mapping every lesson…</p>}
    </div>
  );

  const total = data.courses.reduce((a, c) => a + lessonCount(c), 0);
  return (
    <MotionConfig reducedMotion="user">
      <Canvas3D label={`A 3D map of ${data.courses.length} Gradify courses. The same courses are listed in the panel.`} camera={{ position: [0, 150, 190], fov: 50 }} onPointerMissed={() => {}}>
        <Galaxy data={data} course={course} unit={unit?.id ?? null} still={still} onCourse={open} onUnit={(id) => course && go(course.slug, id)} />
      </Canvas3D>

      <motion.aside
        initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ type: "spring", damping: 26, stiffness: 220 }}
        className="glass absolute inset-x-2 bottom-2 z-20 flex max-h-[48dvh] flex-col overflow-hidden sm:inset-x-auto sm:right-3 sm:top-18 sm:bottom-3 sm:max-h-none sm:w-96"
        aria-label="Courses and lessons"
      >
        <div className="p-3">
          <input type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder={`Search ${total.toLocaleString("en-GB")} lessons`} aria-label="Search every lesson"
            className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2.5 text-sm placeholder:text-white/50" />
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-3" aria-live="polite">
          {query.trim().length >= 2 ? (
            hits.length ? (
              <ul className="space-y-1">
                {hits.map((h) => (
                  <li key={`${h.course.slug}/${h.lesson[0]}`}>
                    <a href={lessonUrl(h.course, h.lesson[0])} className="block rounded-xl px-3 py-2 hover:bg-white/10">
                      <span className="block text-sm">{h.lesson[1]}</span>
                      <span className="block text-xs text-white/55">{h.course.name} · {h.unit.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            ) : <p className="px-1 text-sm text-white/60">No lesson title matches “{query}”. Try a single key word.</p>
          ) : (
            <AnimatePresence mode="wait" initial={false}>
              <motion.div key={course ? `${course.slug}/${unit?.id ?? ""}` : "all"} initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -18 }} transition={{ duration: 0.18 }}>
                {!course ? (
                  data.fields.map((f, i) => (
                    <section key={f.name} className="mb-4">
                      <h2 className="mb-1.5 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-white/60"><i className="size-2 rounded-full" style={{ background: f.colour }} />{f.name}</h2>
                      <div className="flex flex-wrap gap-1.5">
                        {data.courses.filter((c) => c.field === i).map((c) => (
                          <motion.button key={c.slug} type="button" onClick={() => open(c)} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} className="rounded-xl border border-white/12 px-3 py-1.5 text-sm hover:bg-white/10">{c.name}</motion.button>
                        ))}
                      </div>
                    </section>
                  ))
                ) : !unit ? (
                  <>
                    <button type="button" onClick={() => go("")} className="text-xs text-white/60 hover:text-white">← All courses</button>
                    <h1 className="mt-1 text-2xl font-bold tracking-tight">{course.name}</h1>
                    <p className="mb-3 text-sm text-white/60">{course.units.length} units · {lessonCount(course)} lessons · <a className="underline" href={course.page}>Open the course</a></p>
                    <ol className="space-y-1">
                      {course.units.map((u, i) => (
                        <li key={u.id}><button type="button" onClick={() => go(course.slug, u.id)} className="flex w-full items-baseline gap-3 rounded-xl px-3 py-2 text-left hover:bg-white/10">
                          <span className="w-5 text-xs tabular-nums text-white/45">{i + 1}</span><span className="flex-1 text-sm">{u.title}</span><span className="text-xs text-white/45">{u.lessons.length}</span>
                        </button></li>
                      ))}
                    </ol>
                  </>
                ) : (
                  <>
                    <button type="button" onClick={() => go(course.slug)} className="text-xs text-white/60 hover:text-white">← {course.name}</button>
                    <h1 className="mt-1 mb-3 text-xl font-bold tracking-tight">{unit.title}</h1>
                    <ul className="space-y-0.5">
                      {unit.lessons.map(([id, title]) => (
                        <li key={id}><a href={lessonUrl(course, id)} className="block rounded-xl px-3 py-2 text-sm hover:bg-white/10">{title}</a></li>
                      ))}
                    </ul>
                  </>
                )}
              </motion.div>
            </AnimatePresence>
          )}
        </div>
      </motion.aside>

      {!course && (
        <div className="pointer-events-none absolute left-4 top-20 z-10 max-w-sm">
          <h1 className="text-4xl font-bold leading-[1.05] tracking-tight sm:text-5xl">Everything you can learn, in one sky.</h1>
          <p className="mt-2 text-sm text-white/65">Drag to look around. Pick a star to fly to its course.</p>
        </div>
      )}
    </MotionConfig>
  );
}
