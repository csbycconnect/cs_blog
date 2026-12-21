import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import winnersRaw from '../../data/winners.json';

// How many top entries count as "winners" (shown by default). Change this one number.
const WINNER_COUNT = 3;
// Set to false to hide the score.
const SHOW_SCORES = true;
// Added after each name, e.g. "Vishrutha B V Team". Use ' & Team' etc. if you prefer.
const TEAM_SUFFIX = ' Team';

const EVENT_TITLE = "TRACE'26 - TheByteBoard";

const RUBRIC = [
    { criterion: '1. Staging', marks: 8 },
    { criterion: '2. Time of death', marks: 8 },
    { criterion: '3. Killer and motive', marks: 8 },
    { criterion: '4. Four cleared', marks: 10 },
    { criterion: '5. Mistake, two routes', marks: 6 },
    { criterion: '6. Twist card', marks: 5 },
    { criterion: '7a. Accuracy', marks: 3 },
    { criterion: '7b. Writing', marks: 2 },
];
const RUBRIC_TOTAL = 50;

// Adds " Team" unless the entry already says team / lists several people
const teamName = (name) => {
    const lower = name.toLowerCase();
    if (lower.includes(' team') || lower.includes(' and ')) return name;
    return name + TEAM_SUFFIX;
};

const medal = (rank) => (rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : '');

const mono = { fontFamily: 'var(--font-mono)' };

export default function WinnersModal({ onClose }) {
    const [showAll, setShowAll] = useState(false);

    const winners = winnersRaw.filter(w => w.rank <= WINNER_COUNT);
    const others = winnersRaw.filter(w => w.rank > WINNER_COUNT);

    useEffect(() => {
        const onKey = (e) => { if (e.key === 'Escape') onClose(); };
        window.addEventListener('keydown', onKey);
        const prevOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            window.removeEventListener('keydown', onKey);
            document.body.style.overflow = prevOverflow;
        };
    }, [onClose]);

    const sectionLabel = (text) => (
        <h3 style={{
            ...mono, fontSize: '0.85rem', letterSpacing: '2px', textTransform: 'uppercase',
            color: 'var(--c-yellow)', margin: '0 0 1rem', fontWeight: 700
        }}>
            // {text}
        </h3>
    );

    const winnerCard = (w, i) => {
        const first = w.rank === 1;
        return (
            <li
                key={`${w.rank}-${w.name}-${i}`}
                style={{
                    display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap',
                    padding: first ? '1.25rem 1.25rem' : '1rem 1.25rem',
                    border: '3px solid ' + (first ? 'var(--c-yellow)' : 'var(--c-white)'),
                    backgroundColor: first ? 'var(--c-yellow)' : '#111',
                    color: first ? 'var(--c-black)' : 'var(--c-white)',
                    boxShadow: first ? '6px 6px 0 var(--c-white)' : '4px 4px 0 var(--c-yellow)',
                    transition: 'transform 0.1s, box-shadow 0.1s'
                }}
                onMouseEnter={e => { e.currentTarget.style.transform = 'translate(-2px,-2px)'; }}
                onMouseLeave={e => { e.currentTarget.style.transform = 'translate(0,0)'; }}
            >
                <span style={{ fontSize: first ? '2.2rem' : '1.8rem', lineHeight: 1 }}>{medal(w.rank)}</span>
                <div style={{ flex: '1 1 180px', minWidth: 0 }}>
                    <div style={{ ...mono, fontSize: '0.75rem', letterSpacing: '2px', opacity: 0.75, fontWeight: 700 }}>
                        RANK #{w.rank}
                    </div>
                    <div style={{
                        fontFamily: 'var(--font-serif)', textTransform: 'uppercase',
                        fontSize: first ? 'clamp(1.2rem, 3.5vw, 1.7rem)' : 'clamp(1.05rem, 3vw, 1.35rem)',
                        lineHeight: 1.15, fontWeight: 700, wordBreak: 'break-word'
                    }}>
                        {teamName(w.name)}
                    </div>
                </div>
                {SHOW_SCORES && (
                    <div style={{
                        ...mono, fontWeight: 700, whiteSpace: 'nowrap',
                        padding: '0.35rem 0.75rem',
                        border: '2px solid ' + (first ? 'var(--c-black)' : 'var(--c-yellow)'),
                        color: first ? 'var(--c-black)' : 'var(--c-yellow)'
                    }}>
                        {w.score} / 50
                    </div>
                )}
            </li>
        );
    };

    const otherRow = (w, i) => (
        <li
            key={`${w.rank}-${w.name}-${i}`}
            style={{
                display: 'flex', alignItems: 'center', gap: '0.75rem',
                padding: '0.6rem 0.9rem',
                border: '2px solid rgba(255,255,255,0.35)',
                backgroundColor: '#0d0d0d'
            }}
        >
            <span style={{ ...mono, fontWeight: 700, color: 'var(--c-yellow)', minWidth: '2.6rem' }}>#{w.rank}</span>
            <span style={{ flex: 1, ...mono, fontSize: '0.9rem', textTransform: 'uppercase', wordBreak: 'break-word' }}>
                {teamName(w.name)}
            </span>
            {SHOW_SCORES && (
                <span style={{ ...mono, fontSize: '0.85rem', opacity: 0.85, whiteSpace: 'nowrap' }}>{w.score} / 50</span>
            )}
        </li>
    );

    return createPortal(
        <div
            onClick={onClose}
            style={{
                position: 'fixed', inset: 0, zIndex: 9999,
                backgroundColor: 'rgba(0,0,0,0.82)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                padding: '1rem'
            }}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-label="Event winners"
                onClick={e => e.stopPropagation()}
                style={{
                    width: '100%', maxWidth: '760px', maxHeight: '92vh', overflowY: 'auto',
                    backgroundColor: 'var(--c-black)', color: 'var(--c-white)',
                    border: '4px solid var(--c-yellow)',
                    boxShadow: '12px 12px 0 var(--c-white)',
                    position: 'relative'
                }}
            >
                {/* Header band */}
                <div style={{
                    backgroundColor: 'var(--c-yellow)', color: 'var(--c-black)',
                    padding: 'clamp(1.25rem, 4vw, 2rem)', borderBottom: '4px solid var(--c-black)',
                    position: 'relative'
                }}>
                    <button
                        onClick={onClose}
                        aria-label="Close"
                        style={{
                            position: 'absolute', top: '0.75rem', right: '0.75rem',
                            background: 'var(--c-black)', color: 'var(--c-yellow)',
                            border: '2px solid var(--c-black)', fontWeight: 'bold',
                            width: '2.25rem', height: '2.25rem', cursor: 'pointer', fontSize: '1rem'
                        }}
                    >
                        ✕
                    </button>
                    <div style={{ ...mono, fontSize: '0.8rem', letterSpacing: '3px', fontWeight: 700 }}>
                        🏆 OFFICIAL RESULTS
                    </div>
                    <h2 style={{
                        fontFamily: 'var(--font-serif)', textTransform: 'uppercase',
                        fontSize: 'clamp(1.7rem, 6vw, 2.8rem)', lineHeight: 1.05,
                        margin: '0.4rem 2.5rem 0 0'
                    }}>
                        {EVENT_TITLE}
                    </h2>
                    <p style={{ ...mono, margin: '0.5rem 0 0', fontSize: '0.95rem', fontWeight: 700 }}>
                        Winners<span>.</span>
                    </p>
                </div>

                <div style={{ padding: 'clamp(1.25rem, 4vw, 2rem)' }}>
                    {/* Winners */}
                    {sectionLabel('Winners')}
                    <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                        {winners.map(winnerCard)}
                    </ol>

                    {/* View all */}
                    {others.length > 0 && (
                        <div style={{ marginTop: '1.5rem' }}>
                            <button
                                type="button"
                                onClick={() => setShowAll(v => !v)}
                                aria-expanded={showAll}
                                style={{
                                    ...mono, width: '100%',
                                    padding: '0.8rem 1rem', fontWeight: 700, fontSize: '0.9rem',
                                    textTransform: 'uppercase', letterSpacing: '0.05em', cursor: 'pointer',
                                    backgroundColor: 'transparent', color: 'var(--c-white)',
                                    border: '2px dashed var(--c-white)', transition: 'all 0.2s'
                                }}
                                onMouseEnter={e => { e.currentTarget.style.color = 'var(--c-yellow)'; e.currentTarget.style.borderColor = 'var(--c-yellow)'; }}
                                onMouseLeave={e => { e.currentTarget.style.color = 'var(--c-white)'; e.currentTarget.style.borderColor = 'var(--c-white)'; }}
                            >
                                {showAll ? 'Hide full ranking ↑' : `View full ranking (${winnersRaw.length}) ↓`}
                            </button>

                            {showAll && (
                                <ol style={{ listStyle: 'none', margin: '1rem 0 0', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    {others.map(otherRow)}
                                </ol>
                            )}
                        </div>
                    )}

                    {/* Rubric */}
                    <div style={{ marginTop: '2.25rem' }}>
                        {sectionLabel('Evaluation Rubric')}
                        <div style={{ border: '2px solid var(--c-white)', boxShadow: '4px 4px 0 var(--c-yellow)' }}>
                            <div style={{
                                display: 'flex', justifyContent: 'space-between',
                                padding: '0.6rem 1rem', backgroundColor: 'var(--c-white)', color: 'var(--c-black)',
                                ...mono, fontWeight: 700, fontSize: '0.8rem', letterSpacing: '1.5px', textTransform: 'uppercase'
                            }}>
                                <span>Criterion</span><span>Marks</span>
                            </div>
                            {RUBRIC.map((r, i) => (
                                <div key={r.criterion} style={{
                                    display: 'flex', alignItems: 'center', gap: '1rem',
                                    padding: '0.65rem 1rem',
                                    backgroundColor: i % 2 === 0 ? '#111' : '#0a0a0a',
                                    borderTop: '1px solid rgba(255,255,255,0.15)',
                                    ...mono, fontSize: '0.92rem'
                                }}>
                                    <span style={{ flex: '1 1 40%' }}>{r.criterion}</span>
                                    <span style={{ flex: '1 1 30%', height: '8px', backgroundColor: 'rgba(255,255,255,0.12)' }}>
                                        <span style={{
                                            display: 'block', height: '100%',
                                            width: `${(r.marks / 10) * 100}%`, maxWidth: '100%',
                                            backgroundColor: 'var(--c-yellow)'
                                        }} />
                                    </span>
                                    <span style={{
                                        fontWeight: 700, color: 'var(--c-yellow)', minWidth: '2rem', textAlign: 'right'
                                    }}>{r.marks}</span>
                                </div>
                            ))}
                            <div style={{
                                display: 'flex', justifyContent: 'space-between',
                                padding: '0.8rem 1rem', backgroundColor: 'var(--c-yellow)', color: 'var(--c-black)',
                                ...mono, fontWeight: 700, textTransform: 'uppercase'
                            }}>
                                <span>Total</span><span>{RUBRIC_TOTAL}</span>
                            </div>
                        </div>
                    </div>

                    <p style={{
                        ...mono, marginTop: '1.75rem', paddingTop: '1rem',
                        borderTop: '2px dashed var(--c-white)',
                        fontSize: '0.85rem', opacity: 0.85, lineHeight: 1.5, textAlign: 'center'
                    }}>
                        Results are finalized and no changes will be entertained.
                    </p>
                </div>
            </div>
        </div>,
        document.body
    );
}