/** One `{{cN::answer::hint}}` deletion, with its position in the text it was found in. */
export interface ClozeDeletion {
	start: number;
	/** Just after the closing `}}`. */
	end: number;
	number: number;
	answer: string;
	hint?: string;
}

/** Find every cloze deletion, allowing balanced braces in maths and code. Undefined when the cloze markup is broken or nested. */
export function findClozes(text: string): ClozeDeletion[] | undefined {
	const deletions: ClozeDeletion[] = [];
	let cursor = 0;
	while (cursor < text.length) {
		const relative = text.slice(cursor).search(/\{\{c/i);
		if (relative < 0) break;
		const start = cursor + relative;
		const prefix = /^\{\{c([1-9]\d*)::/.exec(text.slice(start));
		if (!prefix) return undefined;
		const bodyStart = start + prefix[0].length;
		let depth = 0;
		let end = bodyStart;
		for (; end < text.length; end++) {
			if (depth === 0 && text.startsWith('}}', end)) break;
			if (text[end] === '{') depth++;
			else if (text[end] === '}') { if (depth === 0) return undefined; depth--; }
		}
		if (end === text.length || depth !== 0) return undefined;
		const body = text.slice(bodyStart, end);
		if (/\{\{c/i.test(body)) return undefined;
		const separator = body.indexOf('::');
		deletions.push({
			start, end: end + 2, number: Number(prefix[1]),
			answer: separator < 0 ? body : body.slice(0, separator),
			hint: separator < 0 ? undefined : body.slice(separator + 2),
		});
		cursor = end + 2;
	}
	return deletions;
}

/** Require c1 deletions for one recall task, allowing balanced braces in maths and code. */
export function validCloze(text: string): boolean {
	const deletions = findClozes(text);
	return !!deletions?.length && deletions.every(deletion => deletion.number === 1 && deletion.answer.trim() !== '');
}
