/**
 * Everything the docs, the playground, the types and the tests know about the pieces.
 * This file is data only. It never touches the DOM.
 */
import { COLORS, AT } from './core/element.js';
import { EDGES } from './core/edges.js';
import { ENTRANCES } from './core/behaviours.js';
import { PAPER_MATERIALS, PAPER_RULES, NOTE_KINDS, NOTE_CURLS } from './elements/paper.js';
import { TAPE_KINDS, TAPE_PATTERNS, TAPE_ENDS, FLAG_SHAPES, TAB_SHAPES, RIBBON_SHAPES } from './elements/tape.js';
import { PHOTO_FRAMES, PHOTO_TONES, CORNER_KINDS } from './elements/photo.js';
import { PIN_KINDS, CLIP_KINDS, FASTENER_KINDS, SEAL_KINDS, STICKER_SHAPES, STICKER_FINISHES } from './elements/fasteners.js';
import { LABEL_KINDS, TAG_KINDS, TAG_STRINGS, SWATCH_KINDS, DATE_KINDS } from './elements/labels.js';
import { STAMP_SHAPES, INK_SHAPES, INK_WEAR, ENVELOPE_KINDS } from './elements/post.js';
import { TICKET_KINDS } from './elements/ticket.js';
import { BUTTON_LOOKS, BUTTON_SIZES } from './elements/button.js';
import { BOARD_SURFACES, BOARD_LAYOUTS, BOARD_FRAMES, STRING_PEGS } from './elements/board.js';
import { MARK_KINDS } from './elements/mark.js';
import { CARD_KINDS, BUNTING_SHAPES, FRAME_KINDS, CONFETTI_SHAPES, DIVIDER_KINDS } from './elements/extras.js';

export const GROUPS = [
  { id: 'paper', name: 'Paper', about: 'Sheets with real edges, rules and punched holes.' },
  { id: 'notes', name: 'Notes and cards', about: 'Sticky notes, tear-off pads and small printed cards.' },
  { id: 'tape', name: 'Tape and trim', about: 'Tape, page flags, tabs, ribbons and dividers.' },
  { id: 'photos', name: 'Photos and frames', about: 'Instant prints, film strips, photo corners and frames.' },
  { id: 'fasteners', name: 'Pins and clips', about: 'Everything that holds one piece of paper to another.' },
  { id: 'stickers', name: 'Stickers', about: 'Die-cut shapes in matte, gloss, foil and holographic finishes.' },
  { id: 'labels', name: 'Labels and tags', about: 'Label-maker strips, luggage tags, paint chips and calendar leaves.' },
  { id: 'post', name: 'Post and ink', about: 'Postage stamps, rubber-stamp ink and envelopes that open.' },
  { id: 'tickets', name: 'Tickets', about: 'Tickets, coupons and receipts with stubs you can tear off.' },
  { id: 'buttons', name: 'Buttons', about: 'Real buttons and links that look like paper, tape and ink.' },
  { id: 'boards', name: 'Boards', about: 'Surfaces that arrange the pieces and let people move them.' },
  { id: 'party', name: 'Party', about: 'Bunting and confetti for the days that deserve them.' },
  { id: 'marks', name: 'Marks', about: 'Coffee rings, ink blots and other signs of a desk in use.' },
];

const text = (name, about, def = '') => ({ name, type: 'text', default: def, about });
const flag = (name, about) => ({ name, type: 'boolean', default: false, about });
const list = (name, values, def, about) => ({ name, type: 'enum', values, default: def, about });

/** Attributes that every piece understands. */
export const COMMON = [
  text('seed', 'Any text. The same seed always draws the same edges, tilt and wear, so a page looks the same on every visit.'),
  text('tilt', 'A lean in degrees, or "auto" to let the seed choose a small one.'),
  list('color', COLORS, '', 'A colour from the palette, or any CSS colour.'),
  flag('loose', 'Lets people pick the piece up, throw it and watch it settle.'),
  flag('lift', 'Raises the piece a little when the pointer is over it.'),
  list('enter', ENTRANCES, '', 'Plays an entrance the first time the piece scrolls into view.'),
  list('at', AT, '', 'Sticks the piece to an edge or corner of the piece it sits inside.'),
];

export const ELEMENTS = [
  {
    tag: 'dc-paper', name: 'Paper', group: 'paper', className: 'Paper',
    about: 'A sheet of paper that holds any content. Each side can have its own edge, and the edge is drawn from the seed.',
    attrs: [
      list('material', PAPER_MATERIALS, 'white', 'What the sheet is made of.'),
      list('rule', PAPER_RULES, 'plain', 'The printed ruling on the sheet.'),
      list('edges', EDGES, 'cut', 'The edge used on all four sides.'),
      list('top', EDGES, '', 'The edge of the top side only.'),
      list('right', EDGES, '', 'The edge of the right side only.'),
      list('bottom', EDGES, '', 'The edge of the bottom side only.'),
      list('left', EDGES, '', 'The edge of the left side only.'),
      list('holes', ['left', 'top'], '', 'Punches three binder holes along one side.'),
      flag('margin', 'Draws the red margin line of a school notebook.'),
      list('fold', ['top-left', 'top-right', 'bottom-left', 'bottom-right'], '', 'Folds one corner over.'),
      list('stack', ['0', '1', '2', '3', '4'], '0', 'The number of sheets lying underneath.'),
    ],
    slots: [['', 'The content written on the sheet.'], ['on', 'Tape, pins and clips placed with the at attribute.']],
    example: '<dc-paper material="cream" rule="lined" bottom="torn" tilt="-1">\n  <h3>Things to bring</h3>\n  <p>A pencil, a ruler and a good idea.</p>\n  <dc-tape at="top"></dc-tape>\n</dc-paper>',
  },
  {
    tag: 'dc-note', name: 'Note', group: 'notes', className: 'Note',
    about: 'A sticky note with a curl at the bottom and a shadow that shows it lifting off the page.',
    attrs: [
      list('kind', NOTE_KINDS, 'sticky', 'The printed style of the note.'),
      list('curl', NOTE_CURLS, 'soft', 'How the bottom edge lifts away from the page.'),
    ],
    slots: [['', 'What is written on the note.'], ['on', 'Tape, pins and clips placed with the at attribute.']],
    example: '<dc-note color="lemon" tilt="auto" loose>Call the printer before noon.</dc-note>',
  },
  {
    tag: 'dc-pad', name: 'Pad', group: 'notes', className: 'Pad',
    about: 'A pad of sheets. Each child is one sheet, and a click tears the top one away.',
    attrs: [
      flag('loop', 'Puts a torn sheet at the back of the pad so the pad never runs out.'),
      text('label', 'The name read to screen readers.', 'Tear off the top sheet'),
    ],
    slots: [['', 'One element for each sheet. The first one is on top.']],
    events: [['dc-tear', 'Fires after a sheet has been torn away.']],
    methods: [['tear()', 'Tears the top sheet away.']],
    example: '<dc-pad loop>\n  <dc-note>Monday</dc-note>\n  <dc-note color="rose">Tuesday</dc-note>\n  <dc-note color="mint">Wednesday</dc-note>\n</dc-pad>',
  },
  {
    tag: 'dc-card', name: 'Card', group: 'notes', className: 'Card',
    about: 'A small printed card, such as a postcard back, a library due-date slip or a recipe card.',
    attrs: [
      list('kind', CARD_KINDS, 'postcard', 'The kind of card.'),
      text('heading', 'The printed heading. Each kind has its own default.'),
    ],
    slots: [['', 'What is written on the card.'], ['on', 'Tape, pins and clips placed with the at attribute.']],
    example: '<dc-card kind="recipe" heading="Lemon cake">Zest two lemons into the sugar and rub them together.</dc-card>',
  },
  {
    tag: 'dc-tape', name: 'Tape', group: 'tape', className: 'Tape',
    about: 'A strip of tape with torn ends. Put it inside another piece with the at attribute and it holds that piece down.',
    attrs: [
      list('kind', TAPE_KINDS, 'washi', 'The material of the tape.'),
      list('pattern', TAPE_PATTERNS, 'plain', 'The print on the tape.'),
      list('ends', TAPE_ENDS, 'torn', 'How the two ends were cut.'),
      text('length', 'The length as a CSS size.'),
      text('width', 'The width as a CSS size.'),
    ],
    slots: [['', 'Optional words written on the tape.']],
    example: '<dc-tape kind="washi" pattern="stripes" color="mint" length="8rem"></dc-tape>',
  },
  {
    tag: 'dc-flag', name: 'Flag', group: 'tape', className: 'Flag',
    about: 'A page flag that sticks out past the edge of the piece it marks.',
    attrs: [list('shape', FLAG_SHAPES, 'flag', 'The shape of the free end.')],
    slots: [['', 'A word or two printed on the flag.']],
    example: '<dc-paper>\n  Sign on the dotted line.\n  <dc-flag at="right" color="coral">Sign</dc-flag>\n</dc-paper>',
  },
  {
    tag: 'dc-tab', name: 'Tab', group: 'tape', className: 'Tab',
    about: 'An index tab that sits outside the edge of a sheet, like the dividers in a ring binder.',
    attrs: [list('shape', TAB_SHAPES, 'round', 'The shape of the tab.')],
    slots: [['', 'The label on the tab.']],
    example: '<dc-paper>\n  Chapter one\n  <dc-tab at="top-left" color="sky">Notes</dc-tab>\n</dc-paper>',
  },
  {
    tag: 'dc-ribbon', name: 'Ribbon', group: 'tape', className: 'Ribbon',
    about: 'A stitched ribbon in four shapes: a banner, a bookmark, a corner sash and a prize rosette.',
    attrs: [list('shape', RIBBON_SHAPES, 'banner', 'The shape of the ribbon.')],
    slots: [['', 'The words on the ribbon.']],
    example: '<dc-ribbon shape="rosette" color="gold">1st</dc-ribbon>',
  },
  {
    tag: 'dc-divider', name: 'Divider', group: 'tape', className: 'Divider',
    about: 'A horizontal rule made of paper, tape or thread. It fills the width it is given.',
    attrs: [list('kind', DIVIDER_KINDS, 'torn', 'What the divider is made of.')],
    example: '<dc-divider kind="cut"></dc-divider>',
  },
  {
    tag: 'dc-photo', name: 'Photo', group: 'photos', className: 'Photo',
    about: 'A photo print. Without a picture it draws a small landscape from the seed, so a layout never looks empty.',
    attrs: [
      text('src', 'The address of the picture. A photo booth strip takes up to four, separated by spaces.'),
      text('alt', 'A description of the picture for people who cannot see it.'),
      list('frame', PHOTO_FRAMES, 'polaroid', 'The kind of print.'),
      list('tone', PHOTO_TONES, 'none', 'A colour treatment for the picture.'),
      text('caption', 'A handwritten caption. The caption slot does the same job.'),
      list('fit', ['cover', 'contain'], 'cover', 'How the picture fills its window.'),
      flag('develop', 'Lets the picture appear slowly, like an instant print.'),
      flag('aged', 'Yellows the paper and darkens the corners.'),
    ],
    slots: [['', 'An img, video or svg to use as the picture.'], ['caption', 'The caption.'], ['on', 'Tape, pins and clips placed with the at attribute.']],
    methods: [['developAgain()', 'Plays the developing effect again.']],
    example: '<dc-photo frame="polaroid" caption="Lisbon, day two" tilt="3" loose>\n  <dc-tape at="top"></dc-tape>\n</dc-photo>',
  },
  {
    tag: 'dc-corners', name: 'Corners', group: 'photos', className: 'Corners',
    about: 'Photo corners that hold whatever you put inside, the way an album page does.',
    attrs: [
      list('kind', CORNER_KINDS, 'triangle', 'The shape of each corner.'),
      text('only', 'A list of the corners to draw, such as "top-left bottom-right".'),
    ],
    slots: [['', 'The picture or card being held.']],
    example: '<dc-corners color="ink">\n  <img src="holiday.jpg" alt="A beach at low tide" width="240">\n</dc-corners>',
  },
  {
    tag: 'dc-frame', name: 'Frame', group: 'photos', className: 'Frame',
    about: 'A frame around any content, from a gallery mat to a strip of tape on each corner.',
    attrs: [list('kind', FRAME_KINDS, 'mat', 'The kind of frame.')],
    slots: [['', 'The picture or content being framed.'], ['on', 'Pieces placed with the at attribute.']],
    example: '<dc-frame kind="gold">\n  <img src="portrait.jpg" alt="A portrait in oils" width="220">\n</dc-frame>',
  },
  {
    tag: 'dc-pin', name: 'Pin', group: 'fasteners', className: 'Pin',
    about: 'A pin with a shadow. Place it with the at attribute and it pins the piece it sits inside.',
    attrs: [list('kind', PIN_KINDS, 'push', 'The kind of pin.')],
    example: '<dc-note>\n  Pinned to the wall.\n  <dc-pin at="top" color="red"></dc-pin>\n</dc-note>',
  },
  {
    tag: 'dc-clip', name: 'Clip', group: 'fasteners', className: 'Clip',
    about: 'A paper clip, binder clip, clothes peg or bulldog clip that grips the edge of a piece.',
    attrs: [list('kind', CLIP_KINDS, 'paper', 'The kind of clip.')],
    example: '<dc-paper>\n  Two pages, clipped.\n  <dc-clip at="top-left"></dc-clip>\n</dc-paper>',
  },
  {
    tag: 'dc-fastener', name: 'Fastener', group: 'fasteners', className: 'Fastener',
    about: 'The small hardware: staples, brass brads, eyelets, stitches, sewing buttons and safety pins.',
    attrs: [
      list('kind', FASTENER_KINDS, 'staple', 'The kind of fastener.'),
      text('length', 'The length of a staple, a row of stitches or a safety pin, as a CSS size.'),
    ],
    example: '<dc-paper>\n  Stapled in the corner.\n  <dc-fastener at="top-left"></dc-fastener>\n</dc-paper>',
  },
  {
    tag: 'dc-seal', name: 'Seal', group: 'fasteners', className: 'Seal',
    about: 'A wax seal with drips drawn from the seed, a gold foil seal, or a blind emboss pressed into the paper.',
    attrs: [
      list('kind', SEAL_KINDS, 'wax', 'The kind of seal.'),
      flag('ribbon', 'Adds two ribbon tails underneath.'),
    ],
    slots: [['', 'A letter or symbol pressed into the seal.']],
    example: '<dc-seal color="red" ribbon>A</dc-seal>',
  },
  {
    tag: 'dc-sticker', name: 'Sticker', group: 'stickers', className: 'Sticker',
    about: 'A die-cut sticker with a white border. The diecut shape wraps a border around any emoji, text or image.',
    attrs: [
      list('shape', STICKER_SHAPES, 'dot', 'The shape of the sticker.'),
      list('finish', STICKER_FINISHES, 'matte', 'The surface of the sticker.'),
    ],
    slots: [['', 'A short word, an emoji or an image.']],
    example: '<dc-sticker shape="star" finish="holo" tilt="auto">New</dc-sticker>',
  },
  {
    tag: 'dc-label', name: 'Label', group: 'labels', className: 'Label',
    about: 'A small label, from an embossed label-maker strip to a name badge.',
    attrs: [
      list('kind', LABEL_KINDS, 'embossed', 'The kind of label.'),
      text('heading', 'The big word on a name badge.', 'HELLO'),
      text('sub', 'The small line on a name badge.', 'my name is'),
    ],
    slots: [['', 'The words on the label.']],
    example: '<dc-label kind="embossed">Do not open</dc-label>',
  },
  {
    tag: 'dc-tag', name: 'Tag', group: 'labels', className: 'Tag',
    about: 'A tag with a punched hole and a loop of string.',
    attrs: [
      list('kind', TAG_KINDS, 'luggage', 'The shape of the tag.'),
      list('string', TAG_STRINGS, '', 'What hangs from the hole. Each kind has its own default.'),
    ],
    slots: [['', 'The words on the tag.'], ['on', 'Pieces placed with the at attribute.']],
    example: '<dc-tag kind="gift" tilt="-4">For Maya</dc-tag>',
  },
  {
    tag: 'dc-swatch', name: 'Swatch', group: 'labels', className: 'Swatch',
    about: 'A paint chip that shows a colour with its name and code, or a strip of several colours.',
    attrs: [
      list('kind', SWATCH_KINDS, 'chip', 'One colour or a strip of several.'),
      text('name', 'The name printed under the colour.'),
      text('code', 'The code printed under the name. It defaults to the colour itself.'),
      text('colors', 'The colours of a strip, separated by commas.'),
    ],
    slots: [['', 'The name, if you would rather write it as content.']],
    example: '<dc-swatch color="sage" name="Garden gate"></dc-swatch>',
  },
  {
    tag: 'dc-date', name: 'Date', group: 'labels', className: 'DateLeaf',
    about: 'A calendar leaf for one date, written in the language of the reader.',
    attrs: [
      text('date', 'The date as YYYY-MM-DD. It defaults to today.'),
      list('kind', DATE_KINDS, 'leaf', 'The kind of calendar.'),
      text('locale', 'A language tag such as "fr" or "hi-IN". It defaults to the language of the page.'),
    ],
    example: '<dc-date date="2026-12-24" kind="flip"></dc-date>',
  },
  {
    tag: 'dc-stamp', name: 'Stamp', group: 'post', className: 'Stamp',
    about: 'A postage stamp with perforated edges. It draws its own landscape, or shows an image or emoji you give it.',
    attrs: [
      list('shape', STAMP_SHAPES, 'portrait', 'The proportions of the stamp.'),
      text('value', 'The price printed in the corner.'),
      text('label', 'The country or caption printed along the bottom.'),
      flag('cancelled', 'Prints wavy postmark lines across the stamp.'),
    ],
    slots: [['', 'An image, svg or emoji to print on the stamp.']],
    example: '<dc-stamp value="5" label="Portugal" cancelled></dc-stamp>',
  },
  {
    tag: 'dc-ink', name: 'Ink', group: 'post', className: 'Ink',
    about: 'A rubber-stamp impression with worn, uneven ink. It blends into the paper underneath.',
    attrs: [
      list('shape', INK_SHAPES, 'box', 'The outline of the stamp.'),
      list('wear', INK_WEAR, 'medium', 'How much of the ink is missing.'),
      text('top', 'Words that follow the top of a round stamp.'),
      text('bottom', 'Words that follow the bottom of a round stamp.'),
      flag('double', 'Adds a second, thinner outline inside the first.'),
    ],
    slots: [['', 'The words in the middle of the stamp.']],
    example: '<dc-ink color="red" tilt="-8">Approved</dc-ink>',
  },
  {
    tag: 'dc-envelope', name: 'Envelope', group: 'post', className: 'Envelope',
    about: 'An envelope that opens when it is clicked and slides its letter out.',
    attrs: [
      list('kind', ENVELOPE_KINDS, 'classic', 'The paper of the envelope.'),
      { ...flag('open', 'Whether the envelope is open.'), state: true },
      text('label', 'The name read to screen readers.', 'Open the envelope'),
    ],
    slots: [['', 'The letter inside.'], ['seal', 'A seal or sticker that holds the flap shut.'], ['on', 'Pieces placed with the at attribute.']],
    events: [['dc-open', 'Fires when the envelope opens.'], ['dc-close', 'Fires when the envelope closes.']],
    methods: [['toggle(force?)', 'Opens or closes the envelope.']],
    example: '<dc-envelope kind="kraft">\n  <p>You are invited.</p>\n  <dc-seal slot="seal" color="red">M</dc-seal>\n</dc-envelope>',
  },
  {
    tag: 'dc-ticket', name: 'Ticket', group: 'tickets', className: 'Ticket',
    about: 'A ticket with notched corners and a stub. The stub can be torn off with a click.',
    attrs: [
      list('kind', TICKET_KINDS, 'admit', 'The kind of ticket.'),
      text('number', 'A serial number printed on the stub.'),
      flag('barcode', 'Prints a barcode drawn from the seed.'),
      flag('tearable', 'Lets people tear the stub off.'),
    ],
    slots: [['', 'The main part of the ticket.'], ['stub', 'The words on the stub.'], ['on', 'Pieces placed with the at attribute.']],
    events: [['dc-tear', 'Fires after the stub has been torn off.']],
    methods: [['tear()', 'Tears the stub off.'], ['mend()', 'Puts a torn stub back.']],
    example: '<dc-ticket kind="admit" number="0042" tearable>\n  Admit one\n  <span slot="stub">Keep this</span>\n</dc-ticket>',
  },
  {
    tag: 'dc-button', name: 'Button', group: 'buttons', className: 'Button',
    about: 'A real button with keyboard focus and form support. Give it an href and it becomes a link.',
    attrs: [
      list('look', BUTTON_LOOKS, 'paper', 'What the button is made of.'),
      list('size', BUTTON_SIZES, 'md', 'The size of the button.'),
      list('type', ['button', 'submit', 'reset'], 'button', 'What the button does inside a form.'),
      flag('disabled', 'Stops the button from being pressed.'),
      text('href', 'An address. With one, the button is a link.'),
      text('target', 'Where the link opens.'),
      text('rel', 'The relationship of the link.'),
    ],
    slots: [['', 'The label.'], ['start', 'An icon before the label.'], ['end', 'An icon after the label.']],
    example: '<dc-button look="tape" color="butter">Save draft</dc-button>',
  },
  {
    tag: 'dc-board', name: 'Board', group: 'boards', className: 'Board',
    about: 'A surface that arranges its children and keeps loose pieces inside its edges.',
    attrs: [
      list('surface', BOARD_SURFACES, 'none', 'What the board is made of.'),
      list('layout', BOARD_LAYOUTS, 'free', 'How the children are arranged.'),
      list('frame', BOARD_FRAMES, 'none', 'A frame around the board.'),
      text('height', 'The height as a CSS size.'),
      flag('loose', 'Makes every child a loose piece.'),
    ],
    slots: [['', 'The pieces on the board. In the free layout a child can carry x and y attributes, in percent.']],
    methods: [['shuffle()', 'Throws the pieces into a new arrangement.'], ['tidy()', 'Puts every piece back where the layout first placed it.']],
    example: '<dc-board surface="cork" layout="scatter" frame="wood" loose>\n  <dc-note>Buy film</dc-note>\n  <dc-photo caption="Sunday"></dc-photo>\n  <dc-ticket>Admit one</dc-ticket>\n</dc-board>',
  },
  {
    tag: 'dc-string', name: 'String', group: 'boards', className: 'StringLine',
    about: 'A sagging line of string that hangs its children from pegs, pins, clips or tape.',
    attrs: [
      text('sag', 'How far the middle of the string drops, in pixels.', '28'),
      list('pegs', STRING_PEGS, 'peg', 'What holds each piece on the string.'),
    ],
    slots: [['', 'The pieces to hang.']],
    example: '<dc-string pegs="peg">\n  <dc-photo frame="mini"></dc-photo>\n  <dc-photo frame="mini"></dc-photo>\n  <dc-photo frame="mini"></dc-photo>\n</dc-string>',
  },
  {
    tag: 'dc-bunting', name: 'Bunting', group: 'party', className: 'Bunting',
    about: 'A string of paper flags. Give it text and it prints one letter on each flag.',
    attrs: [
      text('text', 'The words to spell out, one letter to a flag.'),
      text('count', 'The number of flags when there is no text.', '7'),
      list('shape', BUNTING_SHAPES, 'triangle', 'The shape of each flag.'),
      text('colors', 'The colours to repeat, separated by commas.', 'coral,butter,mint,sky,lilac,rose'),
      text('sag', 'How far the middle of the string drops, in pixels.', '26'),
    ],
    example: '<dc-bunting text="HOORAY"></dc-bunting>',
  },
  {
    tag: 'dc-confetti', name: 'Confetti', group: 'party', className: 'Confetti',
    about: 'A scatter of paper confetti that lands in the same place on every visit.',
    attrs: [
      list('shape', CONFETTI_SHAPES, 'dots', 'The shape of the pieces.'),
      text('count', 'The number of pieces.', '28'),
      text('colors', 'The colours to use, separated by commas.', 'coral,butter,mint,sky,lilac,rose'),
      flag('cover', 'Spreads the confetti across the whole parent instead of taking up its own space.'),
    ],
    example: '<dc-confetti shape="mix" count="40"></dc-confetti>',
  },
  {
    tag: 'dc-mark', name: 'Mark', group: 'marks', className: 'Mark',
    about: 'A stain or mark left on the desk. Each one is drawn from the seed and blends into what is underneath.',
    attrs: [
      list('kind', MARK_KINDS, 'coffee', 'The kind of mark.'),
      text('length', 'The length of a crease or a strip of tape residue, as a CSS size.'),
    ],
    example: '<dc-mark kind="coffee" seed="monday"></dc-mark>',
  },
];

export const TAGS = ELEMENTS.map((e) => e.tag);

/* ---------- The catalogue: every ready-made piece, with the markup that makes it. ---------- */

const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const items = [];
const add = (group, name, html, tall = false) => items.push({ group, name, html, tall });

// Paper
const MATERIAL_NAMES = {
  white: 'White paper', cream: 'Cream paper', kraft: 'Kraft paper', newsprint: 'Newsprint', manila: 'Manila',
  legal: 'Legal pad yellow', blueprint: 'Blueprint', carbon: 'Carbon paper', cardboard: 'Cardboard',
  vellum: 'Vellum', parchment: 'Parchment', black: 'Black paper',
};
for (const m of PAPER_MATERIALS) add('paper', MATERIAL_NAMES[m], `<dc-paper material="${m}">${MATERIAL_NAMES[m]}</dc-paper>`);
const RULE_NAMES = {
  lined: 'Lined sheet', grid: 'Grid sheet', dot: 'Dot grid sheet', graph: 'Graph paper', isometric: 'Isometric paper',
  ledger: 'Ledger sheet', cornell: 'Cornell notes', checklist: 'Checklist sheet', music: 'Music staves',
};
for (const r of PAPER_RULES.slice(1)) {
  const body = { lined: 'Dear diary,', checklist: 'Milk<br>Stamps<br>Film', cornell: 'Notes', ledger: 'Rent' }[r] || '';
  add('paper', RULE_NAMES[r], `<dc-paper rule="${r}">${body}</dc-paper>`);
}
const EDGE_HTML = {
  torn: ['Torn sheet', '<dc-paper edges="torn">Torn on every side</dc-paper>'],
  ripped: ['Ripped strip', '<dc-paper material="cream" bottom="ripped">Ripped along the bottom</dc-paper>'],
  deckle: ['Deckle edge', '<dc-paper material="cream" edges="deckle">Handmade paper</dc-paper>'],
  pinked: ['Pinked edge', '<dc-paper color="blush" edges="pinked">Cut with pinking shears</dc-paper>'],
  scalloped: ['Scalloped edge', '<dc-paper color="butter" edges="scalloped">A scalloped card</dc-paper>'],
  perforated: ['Perforated sheet', '<dc-paper top="perforated" rule="lined">Torn from a pad</dc-paper>'],
  wavy: ['Wavy edge', '<dc-paper color="sky" edges="wavy">Cut in waves</dc-paper>'],
  spiral: ['Spiral notebook page', '<dc-paper left="spiral" rule="lined">Out of a notebook</dc-paper>'],
};
for (const e of EDGES.slice(1)) if (EDGE_HTML[e]) add('paper', ...EDGE_HTML[e]);
add('paper', 'Loose leaf', '<dc-paper rule="lined" holes="left" margin>History, week four</dc-paper>');
add('paper', 'Top-punched sheet', '<dc-paper holes="top" rule="grid">Filed at the top</dc-paper>');
add('paper', 'Dog-eared page', '<dc-paper material="cream" fold="top-right">A page worth coming back to</dc-paper>');
add('paper', 'Stack of sheets', '<dc-paper stack="3">Three more underneath</dc-paper>');

// Notes and cards
const NOTE_NAMES = { sticky: 'Sticky note', lined: 'Lined sticky note', grid: 'Grid sticky note', dot: 'Dot sticky note', index: 'Index card', memo: 'Memo sheet' };
const NOTE_TEXT = { sticky: 'Back at two.', lined: 'Water the plants.', grid: 'Sketch here.', dot: 'Plan the week.', index: 'Chapter three', memo: 'While you were out' };
for (const k of NOTE_KINDS) add('notes', NOTE_NAMES[k], `<dc-note${k === 'sticky' ? '' : ` kind="${k}"`}>${NOTE_TEXT[k]}</dc-note>`);
add('notes', 'Curled corner note', '<dc-note curl="corner" color="peach">The corner is lifting.</dc-note>');
add('notes', 'Lifted note', '<dc-note curl="lifted" color="butter">Barely stuck down.</dc-note>');
add('notes', 'Flat note', '<dc-note curl="none" color="cream">Pressed flat.</dc-note>');
add('notes', 'Pink sticky note', '<dc-note color="rose">Call Mum.</dc-note>');
add('notes', 'Blue sticky note', '<dc-note color="sky">Ship on Friday.</dc-note>');
add('notes', 'Green sticky note', '<dc-note color="mint">Take a walk.</dc-note>');
add('notes', 'Tear-off pad', '<dc-pad><dc-note>Tear me off.</dc-note><dc-note color="rose">Then me.</dc-note><dc-note color="mint">Then me.</dc-note></dc-pad>');
add('notes', 'Endless pad', '<dc-pad loop><dc-note color="sky">One</dc-note><dc-note color="lilac">Two</dc-note><dc-note color="peach">Three</dc-note></dc-pad>');
add('notes', 'Postcard back', '<dc-card kind="postcard">Wish you were here.</dc-card>');
add('notes', 'Library due-date slip', '<dc-card kind="library">12 Mar\n02 Apr\n19 May</dc-card>', true);
add('notes', 'Recipe card', '<dc-card kind="recipe" heading="Lemon cake">Zest two lemons into the sugar.</dc-card>');
add('notes', 'Business card', '<dc-card kind="business" heading="Paper engineer">Ada Park</dc-card>');
add('notes', 'Flash card', '<dc-card kind="flash" heading="Q">What is 7 × 8?</dc-card>');
add('notes', 'Place card', '<dc-card kind="place" heading="Table four">Noor</dc-card>');

// Tape and trim
const TAPE_NAMES = { washi: 'Washi tape', masking: 'Masking tape', paper: 'Paper tape', kraft: 'Kraft tape', painter: "Painter's tape", magic: 'Magic tape', clear: 'Clear tape', duct: 'Duct tape', electrical: 'Electrical tape' };
for (const k of TAPE_KINDS) add('tape', TAPE_NAMES[k], `<dc-tape${k === 'washi' ? '' : ` kind="${k}"`}></dc-tape>`);
const PATTERN_COLORS = {
  stripes: 'mint', pinstripe: 'sky', candy: 'red', dots: 'rose', confetti: 'lilac', grid: 'butter', gingham: 'coral',
  tartan: 'forest', checker: 'ink', crosshatch: 'sage', dashes: 'peach', zigzag: 'denim', hazard: 'lemon', ruler: 'cream',
};
const PATTERN_NAMES = {
  stripes: 'Striped washi', pinstripe: 'Pinstripe washi', candy: 'Candy-stripe washi', dots: 'Dotted washi', confetti: 'Confetti washi',
  grid: 'Grid washi', gingham: 'Gingham washi', tartan: 'Tartan washi', checker: 'Checkerboard washi', crosshatch: 'Crosshatch washi',
  dashes: 'Stitched washi', zigzag: 'Zigzag washi', hazard: 'Hazard tape', ruler: 'Ruler tape',
};
for (const p of TAPE_PATTERNS.slice(1)) add('tape', PATTERN_NAMES[p], `<dc-tape pattern="${p}" color="${PATTERN_COLORS[p]}"></dc-tape>`);
add('tape', 'Scissor-cut tape', '<dc-tape ends="cut" color="sky"></dc-tape>');
add('tape', 'Pinked tape', '<dc-tape ends="pinked" color="butter"></dc-tape>');
add('tape', 'Written-on tape', '<dc-tape kind="masking">Fragile</dc-tape>');
const FLAG_NAMES = { flag: 'Page flag', arrow: 'Arrow flag', chevron: 'Chevron flag', round: 'Round flag' };
const FLAG_COLORS = { flag: 'coral', arrow: 'lemon', chevron: 'sky', round: 'mint' };
for (const s of FLAG_SHAPES) add('tape', FLAG_NAMES[s], `<dc-flag${s === 'flag' ? '' : ` shape="${s}"`} color="${FLAG_COLORS[s]}">${s === 'arrow' ? 'Sign' : ''}</dc-flag>`);
const TAB_NAMES = { round: 'Index tab', square: 'Square tab', angled: 'Folder tab' };
const TAB_COLORS = { round: 'sky', square: 'peach', angled: 'sand' };
for (const s of TAB_SHAPES) add('tape', TAB_NAMES[s], `<dc-tab${s === 'round' ? '' : ` shape="${s}"`} color="${TAB_COLORS[s]}">${{ round: 'Notes', square: 'Tax', angled: 'A to F' }[s]}</dc-tab>`);
add('tape', 'Ribbon banner', '<dc-ribbon>Thank you</dc-ribbon>');
add('tape', 'Ribbon bookmark', '<dc-ribbon shape="bookmark" color="denim"></dc-ribbon>', true);
add('tape', 'Corner sash', '<dc-paper>A card with a sash<dc-ribbon shape="corner" at="top-right" color="forest">New</dc-ribbon></dc-paper>');
add('tape', 'Prize rosette', '<dc-ribbon shape="rosette" color="gold">1st</dc-ribbon>', true);
const DIVIDER_NAMES = { torn: 'Torn paper divider', tape: 'Tape divider', perforated: 'Perforation line', stitch: 'Stitched line', zigzag: 'Zigzag line', wave: 'Wavy line', cut: 'Cut-here line' };
for (const k of DIVIDER_KINDS) add('tape', DIVIDER_NAMES[k], `<dc-divider${k === 'torn' ? '' : ` kind="${k}"`}></dc-divider>`);

// Photos and frames
const FRAME_NAMES = {
  polaroid: 'Instant photo', noir: 'Black instant photo', square: 'Square instant photo', mini: 'Mini instant photo', wide: 'Wide instant photo',
  print: 'Photo print', deckle: 'Deckle-edge print', scallop: 'Scalloped print', torn: 'Torn print', cameo: 'Cameo portrait',
  slide: 'Slide mount', film: 'Film frame', booth: 'Photo booth strip', postcard: 'Picture postcard',
};
const FRAME_CAPTION = { polaroid: 'Sunday', noir: 'Midnight', wide: 'The whole view', slide: 'Kodak 64', film: '24A', postcard: 'Greetings', cameo: 'Gran, 1962', mini: 'Us' };
for (const f of PHOTO_FRAMES) {
  add('photos', FRAME_NAMES[f], `<dc-photo${f === 'polaroid' ? '' : ` frame="${f}"`}${FRAME_CAPTION[f] ? ` caption="${FRAME_CAPTION[f]}"` : ''}></dc-photo>`, f === 'booth');
}
const TONE_NAMES = { mono: 'Black and white print', sepia: 'Sepia print', faded: 'Faded print', warm: 'Warm print', cool: 'Cool print', vivid: 'Vivid print' };
for (const t of PHOTO_TONES.slice(1)) add('photos', TONE_NAMES[t], `<dc-photo frame="print" tone="${t}"></dc-photo>`);
add('photos', 'Aged instant photo', '<dc-photo aged tone="faded" caption="Summer 1984"></dc-photo>');
add('photos', 'Developing instant photo', '<dc-photo develop caption="Wait for it"></dc-photo>');
const CORNER_NAMES = { triangle: 'Photo corners', strip: 'Strip corners', round: 'Round corners' };
for (const k of CORNER_KINDS) {
  add('photos', CORNER_NAMES[k], `<dc-corners${k === 'triangle' ? '' : ` kind="${k}"`}><dc-photo frame="print"></dc-photo></dc-corners>`);
}
const PICTURE_FRAMES = { mat: 'Gallery mat', wood: 'Wooden frame', gold: 'Gilt frame', black: 'Black frame', tape: 'Taped corners', stitched: 'Stitched fabric frame', scallop: 'Scalloped mount', deckle: 'Deckle mount' };
for (const k of FRAME_KINDS) {
  add('photos', PICTURE_FRAMES[k], `<dc-frame${k === 'mat' ? '' : ` kind="${k}"`}><dc-photo frame="print"></dc-photo></dc-frame>`);
}

// Pins and clips
const PIN_NAMES = { push: 'Push pin', ball: 'Ball-head pin', tack: 'Brass tack', needle: 'Sewing pin', magnet: 'Magnet', nail: 'Nail', flag: 'Map flag pin' };
const PIN_COLORS = { push: 'red', ball: 'denim', needle: 'lemon', flag: 'coral' };
for (const k of PIN_KINDS) add('fasteners', PIN_NAMES[k], `<dc-pin${k === 'push' ? '' : ` kind="${k}"`}${PIN_COLORS[k] ? ` color="${PIN_COLORS[k]}"` : ''}></dc-pin>`);
const CLIP_NAMES = { paper: 'Paper clip', binder: 'Binder clip', peg: 'Clothes peg', bulldog: 'Bulldog clip' };
for (const k of CLIP_KINDS) add('fasteners', CLIP_NAMES[k], `<dc-clip${k === 'paper' ? '' : ` kind="${k}"`}></dc-clip>`);
const FASTENER_NAMES = { staple: 'Staple', brad: 'Brass brad', eyelet: 'Eyelet', stitch: 'Running stitch', cross: 'Cross stitch', button: 'Sewing button', safety: 'Safety pin' };
for (const k of FASTENER_KINDS) add('fasteners', FASTENER_NAMES[k], `<dc-fastener${k === 'staple' ? '' : ` kind="${k}"`}></dc-fastener>`);
add('fasteners', 'Wax seal', '<dc-seal>D</dc-seal>');
add('fasteners', 'Wax seal with ribbon', '<dc-seal color="forest" ribbon>M</dc-seal>', true);
add('fasteners', 'Gold foil seal', '<dc-seal kind="foil">★</dc-seal>');
add('fasteners', 'Blind emboss', '<dc-paper material="cream"><dc-seal kind="emboss">A</dc-seal></dc-paper>');

// Stickers
const STICKER_NAMES = {
  dot: 'Dot sticker', square: 'Square sticker', star: 'Star sticker', heart: 'Heart sticker', burst: 'Starburst sticker', flower: 'Flower sticker',
  ring: 'Reinforcement ring', hex: 'Hexagon sticker', diamond: 'Diamond sticker', triangle: 'Triangle sticker', shield: 'Shield sticker',
  drop: 'Droplet sticker', moon: 'Moon sticker', bolt: 'Lightning sticker', plus: 'Plus sticker', check: 'Tick sticker', arrow: 'Arrow sticker',
  diecut: 'Die-cut sticker',
};
const STICKER_COLORS = {
  dot: 'coral', square: 'sky', star: 'lemon', heart: 'red', burst: 'peach', flower: 'rose', ring: 'white', hex: 'mint', diamond: 'lilac',
  triangle: 'butter', shield: 'denim', drop: 'sky', moon: 'lemon', bolt: 'gold', plus: 'red', check: 'forest', arrow: 'ink',
};
const STICKER_TEXT = { dot: 'Sale', square: 'Hi', burst: 'New', hex: 'v1', shield: 'OK', diecut: '🍋' };
for (const s of STICKER_SHAPES) {
  add('stickers', STICKER_NAMES[s], `<dc-sticker${s === 'dot' ? '' : ` shape="${s}"`}${STICKER_COLORS[s] ? ` color="${STICKER_COLORS[s]}"` : ''}>${STICKER_TEXT[s] || ''}</dc-sticker>`);
}
const FINISH_SHAPES = ['dot', 'star', 'heart', 'burst', 'hex', 'shield'];
const FINISH_NAMES = { gloss: 'Glossy', foil: 'Foil', holo: 'Holographic' };
const FOIL_COLORS = { dot: 'gold', star: 'gold', heart: 'rose', burst: 'silver', hex: 'sky', shield: 'gold' };
for (const f of STICKER_FINISHES.slice(1)) {
  for (const s of FINISH_SHAPES) {
    const c = f === 'holo' ? '' : ` color="${f === 'foil' ? FOIL_COLORS[s] : STICKER_COLORS[s]}"`;
    add('stickers', `${FINISH_NAMES[f]} ${STICKER_NAMES[s].replace(' sticker', '').toLowerCase()}`, `<dc-sticker${s === 'dot' ? '' : ` shape="${s}"`} finish="${f}"${c}>${STICKER_TEXT[s] || ''}</dc-sticker>`);
  }
}

// Labels and tags
const LABEL_HTML = {
  embossed: ['Embossed label', '<dc-label>Do not open</dc-label>'],
  typed: ['Typewritten label', '<dc-label kind="typed">Exhibit A</dc-label>'],
  masking: ['Masking tape label', '<dc-label kind="masking">Spare keys</dc-label>'],
  file: ['File label', '<dc-label kind="file">Invoices 2026</dc-label>'],
  name: ['Name badge', '<dc-label kind="name">Priya</dc-label>'],
  price: ['Price sticker', '<dc-label kind="price">$4.50</dc-label>'],
  caution: ['Caution label', '<dc-label kind="caution">Wet paint</dc-label>'],
  airmail: ['Airmail label', '<dc-label kind="airmail">Par avion</dc-label>'],
};
for (const k of LABEL_KINDS) add('labels', ...LABEL_HTML[k]);
const TAG_HTML = {
  luggage: ['Luggage tag', '<dc-tag>Lisbon</dc-tag>'],
  gift: ['Gift tag', '<dc-tag kind="gift">For Maya</dc-tag>'],
  price: ['Price tag', '<dc-tag kind="price">$12</dc-tag>'],
  round: ['Round key tag', '<dc-tag kind="round">Shed</dc-tag>'],
  key: ['Key fob', '<dc-tag kind="key">Room 12</dc-tag>'],
  arrow: ['Arrow tag', '<dc-tag kind="arrow" string="none">This way</dc-tag>'],
};
for (const k of TAG_KINDS) add('labels', ...TAG_HTML[k]);
add('labels', 'Paint chip', '<dc-swatch color="sage" name="Garden gate"></dc-swatch>');
add('labels', 'Paint strip', '<dc-swatch kind="strip" colors="blush,rose,coral,clay" name="Sunsets"></dc-swatch>', true);
add('labels', 'Tear-off calendar leaf', '<dc-date date="2026-12-24"></dc-date>');
add('labels', 'Flip calendar', '<dc-date date="2026-07-04" kind="flip" color="denim"></dc-date>');
add('labels', 'Date block', '<dc-date date="2026-03-09" kind="block" color="forest"></dc-date>');

// Post and ink
add('post', 'Postage stamp', '<dc-stamp value="5" label="Portugal"></dc-stamp>');
add('post', 'Landscape stamp', '<dc-stamp shape="landscape" value="20" label="Norge"></dc-stamp>');
add('post', 'Square stamp', '<dc-stamp shape="square" value="1" label="Nippon"></dc-stamp>');
add('post', 'Cancelled stamp', '<dc-stamp value="12" label="India" cancelled></dc-stamp>');
add('post', 'Emoji stamp', '<dc-stamp value="2" label="Citrus" color="butter">🍋</dc-stamp>');
const INK_HTML = {
  box: ['Box stamp', '<dc-ink>Approved</dc-ink>'],
  pill: ['Pill stamp', '<dc-ink shape="pill" color="denim">Received</dc-ink>'],
  oval: ['Oval stamp', '<dc-ink shape="oval" color="forest">Inspected</dc-ink>'],
  bare: ['Bare ink', '<dc-ink shape="bare" color="ink">No. 0042</dc-ink>'],
  round: ['Round seal stamp', '<dc-ink shape="round" top="Quality checked" bottom="Lisbon" color="denim">OK</dc-ink>'],
  postmark: ['Postmark', '<dc-ink shape="postmark" top="Porto" bottom="Portugal" color="ink">24 XII</dc-ink>'],
};
for (const s of INK_SHAPES) add('post', ...INK_HTML[s]);
const INK_WORDS = [
  ['Paid', 'forest', ''], ['Draft', 'graphite', ''], ['Fragile', 'red', ' double'], ['Urgent', 'red', ''], ['Confidential', 'red', ' double'],
  ['Copy', 'denim', ''], ['Void', 'ink', ''], ['Rejected', 'red', ''], ['Top secret', 'red', ' double'], ['Sold', 'red', ''],
  ['Final', 'forest', ''], ['Overdue', 'clay', ''], ['First class', 'denim', ' shape="pill"'], ['Handmade', 'clay', ' shape="oval"'],
];
for (const [word, c, extra] of INK_WORDS) add('post', `${word} stamp`, `<dc-ink color="${c}"${extra}>${word}</dc-ink>`);
const ENVELOPE_NAMES = { classic: 'Envelope', kraft: 'Kraft envelope', airmail: 'Airmail envelope', vellum: 'Vellum envelope', ink: 'Dark envelope' };
for (const k of ENVELOPE_KINDS) {
  const seal = k === 'classic' ? '<dc-seal slot="seal" color="red">D</dc-seal>' : k === 'ink' ? '<dc-seal slot="seal" kind="foil">★</dc-seal>' : '';
  add('post', ENVELOPE_NAMES[k], `<dc-envelope${k === 'classic' ? '' : ` kind="${k}"`}><p>You are invited.</p>${seal}</dc-envelope>`);
}

// Tickets
add('tickets', 'Admission ticket', '<dc-ticket number="0042">Admit one<span slot="stub">Keep</span></dc-ticket>');
add('tickets', 'Raffle ticket', '<dc-ticket kind="raffle" number="318">Raffle<span slot="stub">318</span></dc-ticket>');
add('tickets', 'Boarding pass', '<dc-ticket kind="boarding" barcode>LIS to OPO<br>Gate 14, seat 21C<span slot="stub">21C</span></dc-ticket>');
add('tickets', 'Coupon', '<dc-ticket kind="coupon">One free coffee<span slot="stub">Cut here</span></dc-ticket>');
add('tickets', 'Transit ticket', '<dc-ticket kind="transit" number="77">Single ride<br>Zone 1<span slot="stub">Valid today</span></dc-ticket>');
add('tickets', 'Ticket stub', '<dc-ticket kind="stub">Cloakroom 27</dc-ticket>');
add('tickets', 'Till receipt', '<dc-ticket kind="receipt" barcode>Corner shop<br>Lemons × 6 &nbsp; 2.40<br>Sugar &nbsp; 1.10<br>Total &nbsp; 3.50</dc-ticket>', true);
add('tickets', 'Tear-off ticket', '<dc-ticket color="mint" number="0007" tearable>Click the stub<span slot="stub">Tear</span></dc-ticket>');
add('tickets', 'Barcode ticket', '<dc-ticket color="sky" barcode>Matinee<span slot="stub">Row F</span></dc-ticket>');

// Buttons
const LOOK_HTML = {
  paper: ['Torn paper button', '<dc-button>Read more</dc-button>'],
  tape: ['Tape button', '<dc-button look="tape">Save draft</dc-button>'],
  sticker: ['Sticker button', '<dc-button look="sticker">Follow</dc-button>'],
  stamp: ['Rubber stamp button', '<dc-button look="stamp">Approve</dc-button>'],
  tag: ['Tag button', '<dc-button look="tag">Add to bag</dc-button>'],
  label: ['Label-maker button', '<dc-button look="label">Sign in</dc-button>'],
  ticket: ['Ticket button', '<dc-button look="ticket">Get tickets</dc-button>'],
  note: ['Sticky note button', '<dc-button look="note">Remind me</dc-button>'],
  ribbon: ['Ribbon button', '<dc-button look="ribbon">Subscribe</dc-button>'],
  badge: ['Badge button', '<dc-button look="badge">Join the club</dc-button>'],
};
for (const l of BUTTON_LOOKS) add('buttons', ...LOOK_HTML[l]);
add('buttons', 'Small button', '<dc-button size="sm" look="tape" color="mint">Undo</dc-button>');
add('buttons', 'Large button', '<dc-button size="lg" color="butter">Start a page</dc-button>');
add('buttons', 'Link button', '<dc-button look="sticker" color="rose" href="#catalogue">Browse</dc-button>');

// Boards
const SURFACE_NAMES = {
  cork: 'Cork board', mat: 'Cutting mat', grid: 'Grid desk', dots: 'Dot desk', kraft: 'Kraft desk', linen: 'Linen board', pegboard: 'Pegboard',
  felt: 'Felt board', chalk: 'Chalkboard', whiteboard: 'Whiteboard', wood: 'Wooden desk', blueprint: 'Blueprint table', denim: 'Denim board',
};
const ON_BOARD = ['<dc-note>Buy film</dc-note>', '<dc-photo frame="mini"></dc-photo>', '<dc-sticker shape="star" color="lemon"></dc-sticker>', '<dc-note color="rose">Call back</dc-note>', '<dc-ticket kind="stub">No. 27</dc-ticket>'];
BOARD_SURFACES.slice(1).forEach((s, i) => {
  add('boards', SURFACE_NAMES[s], `<dc-board surface="${s}" layout="scatter" loose>${ON_BOARD[i % 5]}${ON_BOARD[(i + 2) % 5]}</dc-board>`);
});
const LAYOUT_HTML = {
  scatter: ['Scattered pile', '<dc-board layout="scatter" loose><dc-photo frame="mini"></dc-photo><dc-photo frame="mini"></dc-photo><dc-photo frame="mini"></dc-photo></dc-board>'],
  fan: ['Fanned hand', '<dc-board layout="fan" loose><dc-photo frame="mini"></dc-photo><dc-photo frame="mini"></dc-photo><dc-photo frame="mini"></dc-photo></dc-board>'],
  stack: ['Messy stack', '<dc-board layout="stack" loose><dc-note color="sky">Three</dc-note><dc-note color="rose">Two</dc-note><dc-note>One</dc-note></dc-board>'],
  row: ['Tidy row', '<dc-board layout="row"><dc-sticker color="coral"></dc-sticker><dc-sticker shape="star" color="lemon"></dc-sticker><dc-sticker shape="heart" color="red"></dc-sticker></dc-board>'],
  wall: ['Gallery wall', '<dc-board layout="wall" style="--dc-min:4rem;--dc-gap:.8rem;--dc-pad:.6rem"><dc-photo frame="mini"></dc-photo><dc-photo frame="mini"></dc-photo><dc-photo frame="mini"></dc-photo><dc-photo frame="mini"></dc-photo></dc-board>'],
};
for (const l of BOARD_LAYOUTS.slice(1)) add('boards', ...LAYOUT_HTML[l]);
const BOARD_FRAME_NAMES = { wood: 'Framed cork board', white: 'White framed board', black: 'Black framed chalkboard', metal: 'Metal framed whiteboard' };
const BOARD_FRAME_SURFACE = { wood: 'cork', white: 'linen', black: 'chalk', metal: 'whiteboard' };
for (const f of BOARD_FRAMES.slice(1)) {
  add('boards', BOARD_FRAME_NAMES[f], `<dc-board surface="${BOARD_FRAME_SURFACE[f]}" frame="${f}" layout="scatter" loose><dc-note>Pinned<dc-pin at="top"></dc-pin></dc-note></dc-board>`);
}
const PEG_NAMES = { peg: 'Washing line', pin: 'Pinned string', clip: 'Clipped string', tape: 'Taped string', none: 'Bare string' };
for (const p of STRING_PEGS) {
  add('boards', PEG_NAMES[p], `<dc-string${p === 'peg' ? '' : ` pegs="${p}"`}><dc-photo frame="mini"></dc-photo><dc-photo frame="mini"></dc-photo></dc-string>`);
}

// Party
const BUNTING_NAMES = { triangle: 'Pennant bunting', swallowtail: 'Swallowtail bunting', square: 'Square bunting', round: 'Scalloped bunting' };
for (const s of BUNTING_SHAPES) add('party', BUNTING_NAMES[s], `<dc-bunting${s === 'triangle' ? '' : ` shape="${s}"`} count="6"></dc-bunting>`);
add('party', 'Lettered bunting', '<dc-bunting text="HOORAY" shape="square"></dc-bunting>');
const CONFETTI_NAMES = { dots: 'Dot confetti', stars: 'Star confetti', hearts: 'Heart confetti', strips: 'Paper strip confetti', mix: 'Mixed confetti' };
for (const s of CONFETTI_SHAPES) add('party', CONFETTI_NAMES[s], `<dc-confetti${s === 'dots' ? '' : ` shape="${s}"`}></dc-confetti>`);

// Marks
const MARK_NAMES = {
  coffee: 'Coffee ring', water: 'Water ring', ink: 'Ink blot', splatter: 'Ink splatter', smudge: 'Pencil smudge',
  fingerprint: 'Fingerprint', burn: 'Scorch mark', crease: 'Fold crease', residue: 'Tape residue',
};
for (const k of MARK_KINDS) add('marks', MARK_NAMES[k], `<dc-mark${k === 'coffee' ? '' : ` kind="${k}"`}></dc-mark>`);

const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const seen = new Set();
export const CATALOGUE = items.map((it) => {
  let id = slug(it.name);
  while (seen.has(id)) id += '-2';
  seen.add(id);
  return { id, ...it };
});

export const COUNTS = {
  elements: ELEMENTS.length,
  pieces: CATALOGUE.length,
  options: ELEMENTS.reduce((n, e) => n + e.attrs.reduce((m, a) => m + (a.values ? a.values.length : 0), 0), 0),
};

export { cap };
