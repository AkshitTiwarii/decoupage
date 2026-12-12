/**
 * Decoupage: paper pieces for the web.
 * Importing this file registers every piece as a custom element.
 */
export { DcElement, define, PALETTE, COLORS, AT, color } from './core/element.js';
export { EDGES, edge, sheet, corners, blob } from './core/edges.js';
export { rng, hash } from './core/rng.js';
export { ENTRANCES, makeLoose, playEnter } from './core/behaviours.js';

export * from './elements/paper.js';
export * from './elements/tape.js';
export * from './elements/photo.js';
export * from './elements/fasteners.js';
export * from './elements/labels.js';
export * from './elements/post.js';
export * from './elements/ticket.js';
export * from './elements/button.js';
export * from './elements/board.js';
export * from './elements/mark.js';
export * from './elements/extras.js';

export const VERSION = '0.1.0';
