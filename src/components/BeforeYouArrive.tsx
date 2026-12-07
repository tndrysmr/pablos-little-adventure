import { useEffect, useMemo, useState } from 'react'
import { ArrowLeft, ArrowRight, Check, ClipboardCopy, ExternalLink, MessageCircle, Pencil, Send } from 'lucide-react'
import { config } from '../data/config'
import { activitiesQuestion, extraQuestion, foodQuestion, moodQuestion, type Option } from '../data/questionnaire'
import { isUsableUrl, readStorage, writeStorage } from '../lib/helpers'
import Pablo from './Pablo'
import PackingList from './PackingList'
import SectionHeading from './SectionHeading'

type Answers = {
  mood: string
  food: string
  activities: string[]
  extra: string
}

const STORAGE_KEY = 'pablo-questionnaire-draft-v1'
const EMPTY: Answers = { mood: '', food: '', activities: [], extra: '' }
const TOTAL = 4

const PABLO_LINES = [
  'Before I approve this trip, I need some information. Four questions. I timed it.',
  'Noted. Now the important part: food.',
  'Pick three. Not two. Not four. Three.',
  "Last one. It's optional. I'm not a monster.",
]

export default function BeforeYouArrive() {
  const [answers, setAnswers] = useState<Answers>(() => ({ ...EMPTY, ...readStorage<Partial<Answers>>(STORAGE_KEY, {}) }))
  const [step, setStep] = useState(0) // 0–3 questions, 4 = done
  const [error, setError] = useState('')

  useEffect(() => writeStorage(STORAGE_KEY, answers), [answers])

  const update = (patch: Partial<Answers>) => {
    setAnswers((a) => ({ ...a, ...patch }))
    setError('')
  }

  const validate = (): string => {
    if (step === 0 && !answers.mood) return "Pick one first. I can't approve a blank form."
    if (step === 1 && !answers.food) return 'Pick one. "Anything" is also an option, you know.'
    if (step === 2 && answers.activities.length !== activitiesQuestion.pick)
      return `Exactly ${activitiesQuestion.pick}, please. You have ${answers.activities.length}.`
    return ''
  }

  const next = () => {
    const msg = validate()
    if (msg) return setError(msg)
    setError('')
    setStep((s) => Math.min(TOTAL, s + 1))
  }
  const back = () => {
    setError('')
    setStep((s) => Math.max(0, s - 1))
  }

  const toggleActivity = (value: string) => {
    const has = answers.activities.includes(value)
    if (!has && answers.activities.length >= activitiesQuestion.pick) {
      setError(`Three max. Unselect one first. Rules are rules.`)
      return
    }
    update({ activities: has ? answers.activities.filter((v) => v !== value) : [...answers.activities, value] })
  }

  const done = step >= TOTAL

  return (
    <section id="before" className="bg-blush/35 px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-3xl">
        <SectionHeading
          eyebrow="A few questions"
          title="Before You Arrive ♡"
          subtitle="Pablo wants to know what would make this trip good for you. For planning purposes, obviously."
        />

        <div className="card relative overflow-hidden">
          <span className="tape -top-2 left-10 -rotate-6" aria-hidden="true" />

          {done ? (
            <Completion answers={answers} onEdit={() => setStep(0)} />
          ) : (
            <div className="p-5 sm:p-8">
              {/* Pablo intro */}
              <div className="flex items-start gap-3">
                <Pablo expression={step === 1 ? 'excited' : step === 3 ? 'happy' : 'idle'} size={64} />
                <div className="mt-1 rounded-2xl rounded-tl-sm bg-cream px-4 py-3">
                  <p className="pixel-label text-[10px] text-dusty-deep">Pablo</p>
                  <p className="text-[0.95rem] leading-snug font-semibold">{PABLO_LINES[step]}</p>
                </div>
              </div>

              {/* Progress */}
              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-bold text-cocoa">
                  <span className="pixel-label">
                    Question {step + 1} of {TOTAL}
                  </span>
                  <span>{step === 3 ? 'Optional' : 'Required'}</span>
                </div>
                <div className="mt-2 grid grid-cols-4 gap-1.5" aria-hidden="true">
                  {Array.from({ length: TOTAL }).map((_, i) => (
                    <span
                      key={i}
                      className={`h-2 rounded-full transition-colors duration-300 ${i <= step ? 'bg-dusty-deep' : 'bg-line'}`}
                    />
                  ))}
                </div>
              </div>

              {/* Question body */}
              <fieldset key={step} className="mt-6 animate-fade-up">
                {step === 0 && (
                  <SingleChoice
                    legend={moodQuestion.title}
                    options={moodQuestion.options}
                    value={answers.mood}
                    onChange={(mood) => update({ mood })}
                  />
                )}
                {step === 1 && (
                  <SingleChoice
                    legend={foodQuestion.title}
                    options={foodQuestion.options}
                    value={answers.food}
                    onChange={(food) => update({ food })}
                  />
                )}
                {step === 2 && (
                  <>
                    <legend className="text-xl font-extrabold sm:text-2xl">{activitiesQuestion.title}</legend>
                    <p className="mt-1 text-sm font-bold text-cocoa">
                      {answers.activities.length} of {activitiesQuestion.pick} picked
                    </p>
                    <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
                      {activitiesQuestion.options.map((opt) => {
                        const checked = answers.activities.includes(opt)
                        const full = !checked && answers.activities.length >= activitiesQuestion.pick
                        return (
                          <button
                            key={opt}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => toggleActivity(opt)}
                            className={`flex min-h-14 items-center gap-3 rounded-2xl border-2 px-4 py-3 text-left font-bold transition-all ${
                              checked
                                ? 'border-dusty-deep bg-blush/60 text-choco'
                                : full
                                  ? 'border-line bg-white text-cocoa/55'
                                  : 'border-line bg-white text-choco hover:border-dusty'
                            }`}
                          >
                            <span
                              className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 ${
                                checked ? 'border-dusty-deep bg-dusty-deep text-white' : 'border-dusty bg-white'
                              }`}
                            >
                              {checked && <Check size={15} strokeWidth={3.5} className="animate-pop" aria-hidden="true" />}
                            </span>
                            {opt}
                          </button>
                        )
                      })}
                    </div>
                  </>
                )}
                {step === 3 && (
                  <>
                    <legend className="text-xl font-extrabold sm:text-2xl">{extraQuestion.title}</legend>
                    <p className="mt-1 text-sm text-cocoa">Optional. But Pablo reads everything.</p>
                    <label htmlFor="extra" className="sr-only">
                      Anything else
                    </label>
                    <textarea
                      id="extra"
                      rows={4}
                      maxLength={600}
                      value={answers.extra}
                      onChange={(e) => update({ extra: e.target.value })}
                      placeholder={extraQuestion.placeholder}
                      className="lined mt-4 w-full resize-none rounded-2xl border-2 border-line bg-white px-4 py-3 text-base leading-8 text-choco placeholder:text-cocoa/50 focus:border-dusty focus:outline-none"
                    />
                  </>
                )}
              </fieldset>

              {error && (
                <p role="alert" className="mt-4 rounded-xl bg-blush/60 px-4 py-2.5 text-sm font-bold text-choco">
                  {error}
                </p>
              )}

              {/* Nav */}
              <div className="mt-6 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={back}
                  className={`btn btn-soft ${step === 0 ? 'invisible' : ''}`}
                  aria-hidden={step === 0}
                  tabIndex={step === 0 ? -1 : 0}
                >
                  <ArrowLeft size={17} aria-hidden="true" />
                  Back
                </button>
                <button type="button" onClick={next} className="btn btn-primary">
                  {step === TOTAL - 1 ? 'Finish' : 'Next'}
                  <ArrowRight size={17} aria-hidden="true" />
                </button>
              </div>
            </div>
          )}
        </div>

        <PackingList />

        {isUsableUrl(config.questionnaire.embedUrl) && (
          <details className="card mt-6 overflow-hidden">
            <summary className="cursor-pointer px-5 py-4 font-bold text-choco">Prefer a regular form? Open it here.</summary>
            <iframe
              src={config.questionnaire.embedUrl}
              title="Questionnaire form"
              loading="lazy"
              className="h-[640px] w-full border-0 bg-white"
            />
          </details>
        )}
      </div>
    </section>
  )
}

function SingleChoice({
  legend,
  options,
  value,
  onChange,
}: {
  legend: string
  options: Option[]
  value: string
  onChange: (v: string) => void
}) {
  return (
    <>
      <legend className="text-xl font-extrabold sm:text-2xl">{legend}</legend>
      <div role="radiogroup" aria-label={legend} className="mt-4 grid gap-2.5 sm:grid-cols-2">
        {options.map((opt) => {
          const selected = value === opt.value
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(opt.value)}
              className={`relative flex min-h-[72px] flex-col justify-center rounded-2xl border-2 px-4 py-3 text-left transition-all ${
                selected ? 'border-dusty-deep bg-blush/60' : 'border-line bg-white hover:-translate-y-0.5 hover:border-dusty'
              }`}
            >
              <span className="pr-8 font-extrabold text-choco">{opt.value}</span>
              <span className="text-sm text-cocoa">{opt.hint}</span>
              <span
                className={`absolute top-1/2 right-4 grid h-6 w-6 -translate-y-1/2 place-items-center rounded-full border-2 ${
                  selected ? 'border-dusty-deep bg-dusty-deep text-white' : 'border-dusty bg-white'
                }`}
              >
                {selected && <Check size={14} strokeWidth={3.5} className="animate-pop" aria-hidden="true" />}
              </span>
            </button>
          )
        })}
      </div>
    </>
  )
}

/* ---------------- Completion + sending ---------------- */

function buildSummary(a: Answers) {
  return [
    `Mood: ${a.mood}`,
    `Food: ${a.food}`,
    `Three things: ${a.activities.join(', ')}`,
    `Anything else: ${a.extra.trim() || '-'}`,
  ].join('\n')
}

function Completion({ answers, onEdit }: { answers: Answers; onEdit: () => void }) {
  const q = config.questionnaire
  const [opened, setOpened] = useState(false)
  const [copied, setCopied] = useState(false)

  const googleFormUrl = useMemo(() => {
    const gf = q.googleForm
    if (!isUsableUrl(gf.viewUrl)) return ''
    const url = new URL(gf.viewUrl)
    url.searchParams.set('usp', 'pp_url')
    if (gf.entries.mood) url.searchParams.append(gf.entries.mood, answers.mood)
    if (gf.entries.food) url.searchParams.append(gf.entries.food, answers.food)
    if (gf.entries.activities) answers.activities.forEach((v) => url.searchParams.append(gf.entries.activities, v))
    if (gf.entries.extra && answers.extra.trim()) url.searchParams.append(gf.entries.extra, answers.extra.trim())
    return url.toString()
  }, [q.googleForm, answers])

  const whatsappUrl = /^\d{8,15}$/.test(q.whatsappNumber)
    ? `https://wa.me/${q.whatsappNumber}?text=${encodeURIComponent(`Pablo's questionnaire\n\n${buildSummary(answers)}`)}`
    : ''
  const externalUrl = isUsableUrl(q.externalFormUrl) ? q.externalFormUrl : ''
  const hasChannel = Boolean(googleFormUrl || whatsappUrl || externalUrl)

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(buildSummary(answers))
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked; nothing to do */
    }
  }

  const rows = [
    { label: 'Mood', value: answers.mood },
    { label: 'Food', value: answers.food },
    { label: 'Three things', value: answers.activities.join(' · ') },
    { label: 'Anything else', value: answers.extra.trim() || '—' },
  ]

  return (
    <div className="animate-fade-up p-5 text-center sm:p-8">
      <Pablo expression="excited" size={120} className="mx-auto" />
      <h3 className="mt-3 text-2xl font-extrabold">File complete. Almost.</h3>
      <p className="mx-auto mt-1 max-w-md text-cocoa">
        {hasChannel
          ? "Here's your file. Now send it to the boss. Pablo doesn't do deliveries."
          : "Here's your file. The sending part isn't connected yet, so for now: screenshot this and send it the old-fashioned way."}
      </p>

      <dl className="mx-auto mt-6 grid max-w-md gap-2 rounded-2xl bg-cream p-4 text-left">
        {rows.map((r) => (
          <div key={r.label} className="flex flex-col border-b border-dashed border-line pb-2 last:border-0 last:pb-0">
            <dt className="text-[11px] font-bold tracking-wide text-cocoa/80 uppercase">{r.label}</dt>
            <dd className="font-bold break-words whitespace-pre-line">{r.value}</dd>
          </div>
        ))}
      </dl>

      {hasChannel && (
        <div className="mx-auto mt-6 grid max-w-md gap-2.5">
          {googleFormUrl && (
            <a href={googleFormUrl} target="_blank" rel="noopener noreferrer" onClick={() => setOpened(true)} className="btn btn-primary">
              <Send size={17} aria-hidden="true" />
              Send my answers
            </a>
          )}
          {whatsappUrl && (
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setOpened(true)}
              className={`btn ${googleFormUrl ? 'btn-soft' : 'btn-primary'}`}
            >
              <MessageCircle size={17} aria-hidden="true" />
              Send via WhatsApp
            </a>
          )}
          {externalUrl && !googleFormUrl && (
            <>
              <a
                href={externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setOpened(true)}
                className={`btn ${whatsappUrl ? 'btn-soft' : 'btn-primary'}`}
              >
                <ExternalLink size={17} aria-hidden="true" />
                Open the form
              </a>
              <button type="button" onClick={copy} className="btn btn-soft">
                <ClipboardCopy size={17} aria-hidden="true" />
                {copied ? 'Copied' : 'Copy my answers'}
              </button>
            </>
          )}
        </div>
      )}

      {opened && (
        <p role="status" className="mx-auto mt-4 max-w-md rounded-xl bg-blush/50 px-4 py-2.5 text-sm font-bold">
          Opened in a new tab. Press Submit (or Send) there. Pablo can't see whether you did, so please do.
        </p>
      )}

      <button type="button" onClick={onEdit} className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-cocoa underline-offset-4 hover:underline">
        <Pencil size={14} aria-hidden="true" />
        Change my answers
      </button>
    </div>
  )
}
