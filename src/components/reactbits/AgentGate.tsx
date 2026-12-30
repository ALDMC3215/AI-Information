'use client';
import { useState, useRef, useId, useLayoutEffect, useEffect, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion, AnimatePresence } from 'motion/react';
import './AgentGate.css';

export type AccessScope = 'once' | 'session';
export type AccessDecision = 'allow' | 'deny' | null;
export interface AgentGateLabels {
  once: string;
  session: string;
  allow: string;
  deny: string;
  allowedTitle: string;
  deniedTitle: string;
  onceDesc: string;
  sessionDesc: string;
  deniedDesc: string;
  undo: string;
  durationLabel: string;
}

export interface AgentGateProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  decision?: AccessDecision;
  defaultScope?: AccessScope;
  showScope?: boolean;
  reversible?: boolean;
  labels?: Partial<AgentGateLabels>;
  onDecision?: (decision: AccessDecision, scope: AccessScope) => void;
  onScopeChange?: (scope: AccessScope) => void;
  width?: number;
  radius?: number;
  duration?: number;
  folderColor?: string;
  color?: string;
  surfaceColor?: string;
  className?: string;
  style?: CSSProperties;
}

const scopes: AccessScope[] = ['once', 'session'];
const DEFAULT_LABELS: AgentGateLabels = {
  once: 'Just once',
  session: 'This session',
  allow: 'Allow',
  deny: 'Deny',
  allowedTitle: 'Access allowed',
  deniedTitle: 'Access denied',
  onceDesc: 'For this request only',
  sessionDesc: 'Until this session ends',
  deniedDesc: 'No access granted',
  undo: 'Undo decision',
  durationLabel: 'Access duration'
};

function SvgTick() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}
function SvgClose() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M18 6 6 18" /><path d="m6 6 12 12" />
    </svg>
  );
}
function SvgUndo() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 7v6h6" /><path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
    </svg>
  );
}
function SvgClock() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" />
    </svg>
  );
}
function SvgChat() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
    </svg>
  );
}

export default function AgentGate({
  title = 'Read project files?',
  description = 'Atlas wants to read your project notes.',
  icon,
  decision: controlled,
  defaultScope = 'once',
  showScope = true,
  reversible = true,
  labels: customLabels,
  onDecision,
  onScopeChange,
  width = 360,
  radius = 18,
  duration = 320,
  folderColor = '#e09b2d',
  surfaceColor = 'var(--bg-subtle, #eef1ec)',
  color = 'var(--ink-primary, #14212b)',
  className = '',
  style
}: AgentGateProps = {}) {
  const txt = { ...DEFAULT_LABELS, ...customLabels };
  const [local, setLocal] = useState<AccessDecision>(null);
  const [selected, setSelected] = useState<AccessScope>(defaultScope);
  const [isRtl, setIsRtl] = useState(true);
  const decision = controlled === undefined ? local : controlled;
  const scope = showScope ? selected : 'once';
  const settled = decision !== null;
  const allowed = decision === 'allow';
  const group = useRef<HTMLDivElement>(null);
  const titleId = useId();
  const reduce = useReducedMotion();

  useEffect(() => {
    if (group.current) {
      setIsRtl(getComputedStyle(group.current).direction === 'rtl');
    }
  }, []);
  const time = reduce ? 0 : Math.max(duration, 0) / 1000;
  const spring = time ? { type: 'spring' as const, duration: time, bounce: 0.12 } : { duration: 0 };
  const fade = { duration: time * 0.55 };
  const choose = (next: AccessScope) => {
    if (next === scope) return;
    setSelected(next);
    onScopeChange?.(next);
  };
  const shouldFocus = useRef(false);
  useLayoutEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    (
      group.current?.querySelector<HTMLButtonElement>(
        settled ? '[data-undo]' : '[aria-checked="true"],button[data-deny]'
      ) ?? group.current
    )?.focus({ preventScroll: true });
  }, [settled]);
  const respond = (next: AccessDecision) => {
    shouldFocus.current = true;
    if (controlled === undefined) setLocal(next);
    onDecision?.(next, scope);
  };
  return (
    <div
      ref={group}
      className={`agent-gate ${className}`}
      role="group"
      tabIndex={-1}
      aria-labelledby={titleId}
      style={
        {
          '--ag-bg': surfaceColor,
          '--ag-ink': color,
          '--ag-folder': folderColor,
          '--ag-radius': `${radius}px`,
          width: typeof width === 'number' ? `min(100%, ${width}px)` : width,
          maxWidth: '100%',
          ...style
        } as CSSProperties
      }
    >
      <div className="agent-gate__header">
        <div className="agent-gate__art" aria-hidden="true">
          {icon ?? (
            <motion.svg
              width="50"
              height="50"
              viewBox="0 0 52 52"
              initial={false}
              animate={{ rotate: settled ? 0 : -5 }}
              transition={spring}
            >
              <path
                fill="currentColor"
                d="M4 13a5 5 0 015-5h10c4 0 4 5 8 5h16a5 5 0 015 5v21a5 5 0 01-5 5H9a5 5 0 01-5-5Z"
              />
              <path
                fill="#000"
                opacity=".16"
                d="M4 13a5 5 0 015-5h10c4 0 4 5 8 5h16a5 5 0 015 5v21a5 5 0 01-5 5H9a5 5 0 01-5-5Z"
              />
              <motion.g
                initial={false}
                animate={{
                  y: settled ? 2 : scope === 'session' ? -5 : 0,
                  rotate: settled ? 0 : scope === 'session' ? 7 : -3
                }}
                transition={spring}
              >
                <rect x="8" y="16" width="36" height="24" rx="3" fill="#ffefc9" transform="rotate(-4 26 28)" />
                <rect x="10" y="15" width="33" height="23" rx="3" fill="white" transform="rotate(5 26 27)" />
                <path d="M15 19h12m-12 3h19" stroke="#cbcbd0" strokeLinecap="round" />
              </motion.g>
              <motion.path
                initial={false}
                animate={{ scaleY: settled ? 1.26 : scope === 'session' ? 0.91 : 1 }}
                transition={spring}
                style={{ originY: 1 }}
                fill="currentColor"
                d="M3 25a4 4 0 014-4h13c4 0 4-3 8-3h17a4 4 0 014 4l-1.6 17a6 6 0 01-6 5H10.6a6 6 0 01-6-5Z"
              />
            </motion.svg>
          )}
          <AnimatePresence initial={false}>
            {settled && (
              <motion.span
                className="agent-gate__seal"
                style={{ background: allowed ? '#149766' : '#df554e' }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={spring}
              >
                {allowed ? <SvgTick /> : <SvgClose />}
              </motion.span>
            )}
          </AnimatePresence>
        </div>
        <div className="agent-gate__copy" role="status" aria-atomic="true">
          <motion.div
            key={decision ?? 'ask'}
            initial={reduce || !shouldFocus.current ? false : { opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            transition={fade}
          >
            <div className="agent-gate__title" id={titleId}>
              {settled ? (allowed ? txt.allowedTitle : txt.deniedTitle) : title}
            </div>
            <div className="agent-gate__description">
              {settled
                ? allowed
                  ? scope === 'once'
                    ? txt.onceDesc
                    : txt.sessionDesc
                  : txt.deniedDesc
                : description}
            </div>
          </motion.div>
        </div>
        {settled && reversible && (
          <motion.button
            type="button"
            data-undo=""
            className="agent-gate__tap agent-gate__undo"
            aria-label={txt.undo}
            onClick={() => respond(null)}
            initial={{ opacity: 0, rotate: reduce ? 0 : 40 }}
            animate={{ opacity: 1, rotate: 0 }}
            transition={spring}
          >
            <SvgUndo />
          </motion.button>
        )}
      </div>
      <motion.div
        initial={false}
        animate={{ height: settled ? 0 : 'auto', opacity: settled ? 0 : 1 }}
        transition={{ ...spring, opacity: fade }}
        className="agent-gate__clip"
        inert={settled}
      >
        {showScope && (
          <div role="radiogroup" aria-label={txt.durationLabel} className="agent-gate__switch">
            <motion.div
              className="agent-gate__selection"
              aria-hidden="true"
              initial={false}
              animate={{ x: scope === 'once' ? '0%' : isRtl ? '-100%' : '100%' }}
              transition={spring}
            />
            {scopes.map(option => (
              <button
                type="button"
                key={option}
                role="radio"
                className="agent-gate__tap agent-gate__option"
                data-scope={option}
                aria-checked={scope === option}
                tabIndex={scope === option ? 0 : -1}
                onClick={() => choose(option)}
                onKeyDown={e => {
                  if (!['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
                  e.preventDefault();
                  const next =
                    e.key === 'Home' ? 'once' : e.key === 'End' ? 'session' : scope === 'once' ? 'session' : 'once';
                  choose(next);
                  group.current?.querySelector<HTMLButtonElement>(`[data-scope="${next}"]`)?.focus();
                }}
              >
                {option === 'once' ? <SvgClock /> : <SvgChat />}
                {txt[option]}
              </button>
            ))}
          </div>
        )}
        <div className="agent-gate__actions">
          <button
            type="button"
            data-deny=""
            className="agent-gate__tap agent-gate__deny"
            onClick={() => respond('deny')}
          >
            {txt.deny}
          </button>
          <button type="button" className="agent-gate__tap agent-gate__allow" onClick={() => respond('allow')}>
            {txt.allow}
          </button>
        </div>
      </motion.div>
    </div>
  );
}

