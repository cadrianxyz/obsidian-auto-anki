import { renderMath, sanitizeHTMLToDom } from 'obsidian';
import { renderAnkiField } from '../../anki/render';
import { findClozes } from '../../anki/validation/cloze';

// The review shows each field as the HTML Anki will get, so it goes through the export's own
// conversion. Everything below only changes how that HTML is displayed, never what is exported.

// --- Field HTML ---

/** Wrap each cloze deletion so the review can highlight it. Broken cloze markup is left as written. */
export function highlightClozes(html: string): string {
	const deletions = findClozes(html);
	if (!deletions?.length) return html;
	let result = '';
	let cursor = 0;
	for (const { start, end, number, answer, hint } of deletions) {
		result += html.slice(cursor, start)
			+ `<span class="auto-anki-cloze"><span class="auto-anki-cloze-number">c${number}</span>${answer}`
			+ (hint === undefined ? '' : `<span class="auto-anki-cloze-hint">${hint}</span>`)
			+ '</span>';
		cursor = end;
	}
	return result + html.slice(cursor);
}

/**
 * The field as Anki will get it, with cloze deletions marked. Each image keeps its diagram id as
 * its alt text, so the review can point it at the vault file afterwards.
 */
export function formatFieldHtml(value: string, diagramIds: Iterable<string>): string {
	return highlightClozes(renderAnkiField(value, new Map([...diagramIds].map(id => [id, id]))));
}

// --- Maths ---

export type MathPart = { text: string } | { tex: string; display: boolean };

// The \( \) and \[ \] forms that the export writes for Anki's MathJax.
const MATH = /\\\(([\s\S]+?)\\\)|\\\[([\s\S]+?)\\\]/g;

/** Split text into plain text and maths. */
export function mathParts(text: string): MathPart[] {
	const parts: MathPart[] = [];
	let cursor = 0;
	for (const match of text.matchAll(MATH)) {
		if (match.index > cursor) parts.push({ text: text.slice(cursor, match.index) });
		parts.push(match[1] === undefined ? { tex: match[2], display: true } : { tex: match[1], display: false });
		cursor = match.index + match[0].length;
	}
	if (cursor < text.length) parts.push({ text: text.slice(cursor) });
	return parts;
}

/** Draw the maths in each text node with Obsidian's MathJax. Code keeps its text, as in Anki. */
function renderMaths(root: HTMLElement): void {
	const walker = root.doc.createTreeWalker(root, NodeFilter.SHOW_TEXT);
	const nodes: Text[] = [];
	while (walker.nextNode()) nodes.push(walker.currentNode as Text);
	for (const node of nodes) {
		if (node.parentElement?.closest('code, pre')) continue;
		const parts = mathParts(node.data);
		if (parts.every(part => 'text' in part)) continue;
		node.replaceWith(...parts.map(part => 'text' in part ? part.text : renderMath(part.tex, part.display)));
	}
}

// --- Display ---

/**
 * Show one field formatted as in Anki. `images` maps each diagram id to a vault resource URL.
 * Call Obsidian's `finishRenderMath` once every field is shown.
 */
export function renderFormattedField(container: HTMLElement, value: string, images: ReadonlyMap<string, string>): void {
	container.appendChild(sanitizeHTMLToDom(formatFieldHtml(value, images.keys())));
	for (const image of Array.from(container.querySelectorAll('img'))) {
		const source = images.get(image.alt);
		if (source) image.src = source;
		else image.replaceWith(createSpan({ text: `[${image.alt}]` }));
	}
	renderMaths(container);
}
