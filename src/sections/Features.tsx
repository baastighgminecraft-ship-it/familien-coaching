import { motion } from 'motion/react'
import type { ReactElement } from 'react'

import { Container } from '../components/Container'
import { Monogram } from '../components/DashboardMock'
import { Reveal } from '../components/Reveal'
import { SectionHeading } from '../components/SectionHeading'
import { useContent } from '../i18n'
import { cx } from '../lib/cx'

const visuals: Record<string, () => ReactElement> = {
  collab: ConversationVisual,
  automation: StepsVisual,
  analytics: ProgressVisual,
  integrations: BlocksVisual,
}

export function Features() {
  const { features } = useContent()
  return (
    <section id="features" className="scroll-mt-24 py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow={features.eyebrow} title={features.title} description={features.description} />
        <div className="mt-14 grid auto-rows-[320px] grid-cols-1 gap-4 md:grid-cols-3">
          {features.items.map((item, i) => {
            const Visual = visuals[item.key]
            return (
              <Reveal key={item.key} delay={(i % 3) * 0.08} className={cx(item.span === 2 && 'md:col-span-2')}>
                <article className="depth group relative flex h-full flex-col overflow-hidden rounded-card bg-surface shadow-glow transition-colors duration-300 hover:[--depth-edge:var(--edge-strong)]">
                  <div className="relative flex-1 overflow-hidden">
                    <Visual />
                  </div>
                  {/* Fixed height so dividers line up across a row regardless of copy length. */}
                  <div className="relative h-[96px] border-t border-line px-6 pt-4">
                    <h3 className="text-[16px] font-semibold tracking-tight">{item.title}</h3>
                    <p className="mt-1 line-clamp-2 text-[14px] leading-snug text-muted">{item.description}</p>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

function ConversationVisual() {
  const { conversation } = useContent().features.visuals
  return (
    <div className="absolute inset-0 p-6 pb-0">
      <div className="depth relative flex h-[calc(100%+2px)] flex-col gap-2.5 overflow-hidden rounded-t-[16px] bg-bg/50 p-5">
        <div className="flex items-center gap-2">
          <div className="h-2.5 w-28 rounded-[4px] bg-fg/[0.12]" />
          <div className="ml-auto flex">
            <Monogram initials="MW" hue={20} className="ring-2 ring-surface" />
            <Monogram initials="AW" hue={250} className="-ml-2 ring-2 ring-surface" />
          </div>
        </div>
        {conversation.map((message, i) => (
          <motion.p
            key={message.text}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 + i * 0.15, duration: 0.45 }}
            className={cx(
              'max-w-[86%] rounded-[12px] px-3 py-2 text-[11px] leading-snug',
              message.side === 'right' ? 'self-end bg-accent/15 text-fg' : 'self-start bg-surface-2 text-muted',
            )}
          >
            {message.text}
          </motion.p>
        ))}
      </div>
    </div>
  )
}

function StepsVisual() {
  const { steps } = useContent().features.visuals
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <ol className="relative flex w-full max-w-[260px] flex-col gap-6">
        <svg aria-hidden className="absolute left-[19px] top-6 h-[calc(100%-48px)] w-px overflow-visible">
          <line x1="0.5" y1="0" x2="0.5" y2="100%" stroke="var(--edge-strong)" strokeWidth="1.5" strokeDasharray="4 6" className="animate-dash" strokeLinecap="round" />
        </svg>
        {steps.map((step, i) => (
          <motion.li
            key={step.label}
            initial={{ opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            className="depth relative flex h-11 items-center gap-3 rounded-[14px] bg-bg/60 pl-3 pr-4 text-[13px] backdrop-blur"
          >
            <span className="round size-3 shrink-0 ring-4 ring-surface" style={{ background: step.color, boxShadow: `0 0 16px ${step.color}66` }} />
            {step.label}
          </motion.li>
        ))}
      </ol>
    </div>
  )
}

function ProgressVisual() {
  const { progressLabel, progressDelta } = useContent().features.visuals
  const bars = [38, 52, 44, 68, 60, 82, 74, 96, 88, 100]
  return (
    <div className="absolute inset-0 flex items-end p-6">
      <div className="flex h-[78%] w-full items-end gap-2">
        {bars.map((b, i) => (
          <motion.div
            key={i}
            className="flex-1 origin-bottom rounded-[6px] bg-gradient-to-t from-accent/30 to-accent"
            style={{ height: `${b}%` }}
            initial={{ scaleY: 0.1, opacity: 0.4 }}
            whileInView={{ scaleY: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 + i * 0.06, duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
          />
        ))}
      </div>
      <div className="depth absolute left-6 top-6 rounded-[10px] bg-surface-2 px-2.5 py-1.5 text-[11px] text-muted">
        {progressLabel} <span className="ml-1 text-accent-2">{progressDelta}</span>
      </div>
    </div>
  )
}

function BlocksVisual() {
  const { blocks } = useContent().features.visuals
  return (
    <div className="absolute inset-0 flex items-center justify-center p-6">
      <div className="grid grid-cols-4 gap-2.5 sm:grid-cols-6 sm:gap-3">
        {blocks.map((block, i) => (
          <div
            key={block.name}
            title={block.name}
            className="depth relative grid size-11 place-items-center rounded-[16px] text-[15px] font-semibold animate-float sm:size-13 sm:text-[17px]"
            style={{
              animationDelay: `${(i % 6) * 0.4}s`,
              color: `hsl(${block.hue} ${block.sat}% var(--block-lightness))`,
              background: `linear-gradient(180deg, hsl(${block.hue} ${block.sat}% 55% / 0.2), hsl(${block.hue} ${block.sat}% 30% / 0.08))`,
            }}
          >
            {block.name[0]}
          </div>
        ))}
      </div>
    </div>
  )
}
