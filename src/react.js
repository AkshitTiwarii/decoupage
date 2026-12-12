/**
 * Thin React wrappers. Each one renders the matching custom element, turns
 * `className` into `class`, passes booleans as attributes and wires the
 * events up as props: onGrab, onDrop, onTear, onOpen and onClose.
 */
import { createElement, forwardRef, useEffect, useRef } from 'react';
import './index.js';

const EVENTS = { onGrab: 'dc-grab', onDrop: 'dc-drop', onTear: 'dc-tear', onOpen: 'dc-open', onClose: 'dc-close' };
const kebab = (s) => s.replace(/[A-Z]/g, (c) => '-' + c.toLowerCase());

function wrap(tag, name) {
  const Piece = forwardRef(function Piece(props, ref) {
    const node = useRef(null);
    const handlers = useRef({});
    const attrs = {};
    handlers.current = {};
    for (const key in props) {
      const value = props[key];
      if (key in EVENTS) handlers.current[key] = value;
      else if (key === 'children' || key === 'style' || key === 'key') attrs[key] = value;
      else if (key === 'className') attrs.class = value;
      else if (typeof value === 'function' || key.startsWith('aria-') || key.startsWith('data-')) attrs[key] = value;
      else if (value === false || value === null || value === undefined) continue;
      else attrs[kebab(key)] = value === true ? '' : value;
    }
    useEffect(() => {
      const el = node.current;
      if (!el) return undefined;
      const off = Object.entries(EVENTS).map(([prop, type]) => {
        const listener = (e) => handlers.current[prop]?.(e);
        el.addEventListener(type, listener);
        return () => el.removeEventListener(type, listener);
      });
      return () => off.forEach((fn) => fn());
    }, []);
    attrs.ref = (el) => {
      node.current = el;
      if (typeof ref === 'function') ref(el);
      else if (ref) ref.current = el;
    };
    return createElement(tag, attrs);
  });
  Piece.displayName = name;
  return Piece;
}

export const Paper = wrap('dc-paper', 'Paper');
export const Note = wrap('dc-note', 'Note');
export const Pad = wrap('dc-pad', 'Pad');
export const Card = wrap('dc-card', 'Card');
export const Tape = wrap('dc-tape', 'Tape');
export const Flag = wrap('dc-flag', 'Flag');
export const Tab = wrap('dc-tab', 'Tab');
export const Ribbon = wrap('dc-ribbon', 'Ribbon');
export const Divider = wrap('dc-divider', 'Divider');
export const Photo = wrap('dc-photo', 'Photo');
export const Corners = wrap('dc-corners', 'Corners');
export const Frame = wrap('dc-frame', 'Frame');
export const Pin = wrap('dc-pin', 'Pin');
export const Clip = wrap('dc-clip', 'Clip');
export const Fastener = wrap('dc-fastener', 'Fastener');
export const Seal = wrap('dc-seal', 'Seal');
export const Sticker = wrap('dc-sticker', 'Sticker');
export const Label = wrap('dc-label', 'Label');
export const Tag = wrap('dc-tag', 'Tag');
export const Swatch = wrap('dc-swatch', 'Swatch');
export const DateLeaf = wrap('dc-date', 'DateLeaf');
export const Stamp = wrap('dc-stamp', 'Stamp');
export const Ink = wrap('dc-ink', 'Ink');
export const Envelope = wrap('dc-envelope', 'Envelope');
export const Ticket = wrap('dc-ticket', 'Ticket');
export const Button = wrap('dc-button', 'Button');
export const Board = wrap('dc-board', 'Board');
export const StringLine = wrap('dc-string', 'StringLine');
export const Bunting = wrap('dc-bunting', 'Bunting');
export const Confetti = wrap('dc-confetti', 'Confetti');
export const Mark = wrap('dc-mark', 'Mark');
