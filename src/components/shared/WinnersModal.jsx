import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import winnersRaw from '../../data/winners.json';

// How many top entries count as "winners". Change this one number to show more/fewer.
const WINNER_COUNT = 3;
// Set to false to hide the score column.
const SHOW_SCORES = true;

const medal = (rank) => (rank === 1 ? '🥇' : rank === 2 ? '🥈' : rank === 3 ? '🥉' : '');

export default function WinnersModal({ onClose }) {
    const winners = winnersRaw.filter(w => w.rank <= WINNER_COUNT);

    // Close on Escape + lock background scroll while open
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

    return createPortal(
        <div
            onClick={onClose}
            style={{
                position: 'fixed', inset: 0, zIndex: 9999,
                backgroundColor: 'rgba(0,0,0,0.8)',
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
                    width: '100%', maxWidth: '640px', maxHeight: '90vh', overflowY: 'auto',
                    backgroundColor: 'var(--c-black)',
                    color: 'var(--c-white)',
                    border: '4px solid var(--c-yellow)',
                    boxShadow: '10px 10px 0 var(--c-white)',
                    fontFamily: 'var(--font-mono)',
                    padding: 'clamp(1.25rem, 4vw, 2.5rem)',
                    position: 'relative'
                }}
            >
                <button
                    onClick={onClose}
                    aria-label="Close"
                    style={{
                        position: 'absolute', top: '0.75rem', right: '0.75rem',
                        background: 'var(--c-yellow)', color: 'var(--c-black)',
                        border: '2px solid var(--c-white)', fontWeight: 'bold',
                        width: '2.25rem', height: '2.25rem', cursor: 'pointer', fontSize: '1rem'
                    }}
                >
                    ✕
                </button>

                <h2 style={{
                    fontFamily: 'var(--font-serif)', textTransform: 'uppercase',
                    fontSize: 'clamp(1.6rem, 5vw, 2.4rem)', lineHeight: 1.1,
                    color: 'var(--c-yellow)', margin: '0 2.5rem 0.5rem 0'
                }}>
                    Winners<span style={{ color: 'var(--c-white)' }}>.</span>
                </h2>
                <p style={{ margin: '0 0 1.5rem', opacity: 0.85, fontSize: '0.95rem' }}>
                    TRACE — Case 3 Blog Evaluation
                </p>

                <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                    {winners.map((w, i) => (
                        <li
                            key={`${w.rank}-${w.name}-${i}`}
                            style={{
                                display: 'flex', alignItems: 'center', gap: '1rem',
                                padding: '0.9rem 1rem',
                                border: '2px solid ' + (w.rank === 1 ? 'var(--c-yellow)' : 'var(--c-white)'),
                                backgroundColor: w.rank === 1 ? 'rgba(247,208,0,0.1)' : '#111'
                            }}
                        >
                            <span style={{ fontWeight: 'bold', fontSize: '1.3rem', minWidth: '3rem', color: 'var(--c-yellow)' }}>
                                {medal(w.rank)} #{w.rank}
                            </span>
                            <span style={{ flex: 1, fontWeight: 'bold', textTransform: 'uppercase', fontSize: '1rem' }}>
                                {w.name}
                            </span>
                            {SHOW_SCORES && (
                                <span style={{ fontSize: '0.95rem', opacity: 0.9, whiteSpace: 'nowrap' }}>
                                    {w.score} / 50
                                </span>
                            )}
                        </li>
                    ))}
                </ol>

                <p style={{
                    marginTop: '1.75rem', paddingTop: '1rem',
                    borderTop: '2px dashed var(--c-white)',
                    fontSize: '0.85rem', opacity: 0.85, lineHeight: 1.5
                }}>
                    Results are finalized and no changes will be entertained.
                </p>
            </div>
        </div>,
        document.body
    );
}
