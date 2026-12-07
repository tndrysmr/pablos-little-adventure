import { Download, ExternalLink, Hotel, Lock, Plane } from 'lucide-react'
import type { ReactNode } from 'react'
import { config, type TravelDocument } from '../data/config'
import { driveDownloadUrl, isUsableUrl } from '../lib/helpers'
import PabloSays from './PabloSays'
import SectionHeading from './SectionHeading'

export default function TravelWallet() {
  return (
    <section id="wallet" className="px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-5xl">
        <SectionHeading
          eyebrow="The documents"
          title="Your Travel Wallet"
          subtitle="Everything you need for the trip, in one place."
        />

        <PabloSays className="mx-auto mb-10 w-fit" expression="idle">
          Your tickets. Please don't lose them. I have enough problems already.
        </PabloSays>

        <div className="grid gap-6 md:grid-cols-2 md:gap-8">
          <DocumentCard
            kind="Flight Ticket"
            stamp="Boarding pass-ish"
            dateLine="Fri, 11 Dec 2026"
            icon={<Plane size={22} aria-hidden="true" />}
            doc={config.documents.flight}
            tilt="-rotate-[0.6deg]"
          />
          <DocumentCard
            kind="Hotel Voucher"
            stamp="Somewhere to nap"
            dateLine="11 → 13 Dec 2026 · 2 nights"
            icon={<Hotel size={22} aria-hidden="true" />}
            doc={config.documents.hotel}
            tilt="rotate-[0.6deg]"
          />
        </div>

        <p className="mx-auto mt-8 flex max-w-lg items-start gap-2.5 rounded-2xl bg-white/70 px-4 py-3 text-sm text-cocoa">
          <Lock size={16} className="mt-0.5 shrink-0 text-dusty-deep" aria-hidden="true" />
          <span>
            <strong className="text-choco">Keep your tickets safe.</strong> These buttons open your real travel documents, so
            maybe don't forward this page around.
          </span>
        </p>
      </div>
    </section>
  )
}

type CardProps = {
  kind: 'Flight Ticket' | 'Hotel Voucher'
  stamp: string
  dateLine: string
  icon: ReactNode
  doc: TravelDocument
  tilt: string
}

function DocumentCard({ kind, stamp, dateLine, icon, doc, tilt }: CardProps) {
  const openUrl = isUsableUrl(doc.openUrl) ? doc.openUrl : ''
  const downloadUrl = isUsableUrl(doc.downloadUrl) ? doc.downloadUrl : openUrl ? driveDownloadUrl(openUrl) || openUrl : ''
  const ready = Boolean(openUrl)
  const isFolder = /drive\.google\.com\/drive\/(u\/\d+\/)?folders\//.test(openUrl)

  return (
    <article className={`card relative overflow-hidden ${tilt} transition-transform duration-300 hover:rotate-0`}>
      <span className="tape -top-2 right-8 rotate-6" aria-hidden="true" />

      {/* Ticket head */}
      <div className="flex items-center gap-3 border-b-2 border-dashed border-line px-5 pt-6 pb-5">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-blush text-choco">{icon}</span>
        <div className="min-w-0">
          <p className="pixel-label text-[10px] text-dusty-deep">{stamp}</p>
          <h3 className="text-xl font-extrabold">{kind}</h3>
          <p className="text-sm font-semibold text-cocoa">{dateLine}</p>
        </div>
      </div>

      {/* Ticket notches */}
      <span aria-hidden="true" className="absolute top-[94px] -left-3 h-6 w-6 rounded-full border border-line bg-cream" />
      <span aria-hidden="true" className="absolute top-[94px] -right-3 h-6 w-6 rounded-full border border-line bg-cream" />

      <dl className="grid grid-cols-2 gap-x-4 gap-y-3 px-5 pt-5">
        {doc.details.map((row) => (
          <div key={row.label} className="min-w-0">
            <dt className="text-[11px] font-bold tracking-wide text-cocoa/80 uppercase">{row.label}</dt>
            <dd className="text-[0.95rem] font-bold break-words">{row.value}</dd>
          </div>
        ))}
      </dl>

      <div className="px-5 pt-5 pb-6">
        {ready ? (
          <div className="grid gap-2.5">
            <a href={openUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
              <ExternalLink size={17} aria-hidden="true" />
              Open {kind}
            </a>
            {isFolder ? (
              <p className="text-center text-xs text-cocoa">Opens our shared Drive folder. Tap the file there to view or download it.</p>
            ) : (
              <a href={downloadUrl} target="_blank" rel="noopener noreferrer" className="btn btn-soft">
                <Download size={17} aria-hidden="true" />
                Download {kind}
              </a>
            )}
          </div>
        ) : (
          <div className="rounded-2xl border-2 border-dashed border-dusty/70 bg-blush/30 px-4 py-4 text-center">
            <p className="pixel-label text-xs text-dusty-deep">Coming soon</p>
            <p className="mt-1 text-sm text-cocoa">Pablo is still doing the paperwork. Check back later.</p>
          </div>
        )}
      </div>
    </article>
  )
}
