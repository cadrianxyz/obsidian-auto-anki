// Formatted fields in the review: the export's HTML, with cloze deletions marked and maths found for drawing.
import { describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { findClozes } from '../src/anki/validation/cloze';
import { formatFieldHtml, highlightClozes, mathParts } from '../src/ui/review/formatted-field';

const cloze = (number, answer, hint) => `<span class="auto-anki-cloze"><span class="auto-anki-cloze-number">c${number}</span>${answer}`
	+ (hint === undefined ? '' : `<span class="auto-anki-cloze-hint">${hint}</span>`) + '</span>';

describe('finding cloze deletions', () => {
	test('reads the number, the answer, the hint and where each deletion is', () => {
		assert.deepEqual(findClozes('A {{c1::queue::FIFO}} and {{c2::stack}}.'), [
			{ start: 2, end: 21, number: 1, answer: 'queue', hint: 'FIFO' },
			{ start: 26, end: 39, number: 2, answer: 'stack', hint: undefined },
		]);
	});

	test('keeps balanced braces in maths inside a deletion', () => {
		assert.equal(findClozes('{{c1::$\\frac{1}{n}$}}')?.[0].answer, '$\\frac{1}{n}$');
	});

	test('broken, nested or zero-numbered markup is not read as deletions', () => {
		for (const text of ['{{c1::open', '{{c1::a {{c2::b}} c}}', '{{c0::a}}', '{{c01::a}}', '{{cloze}}']) {
			assert.equal(findClozes(text), undefined, text);
		}
	});
});

describe('formatted review fields', () => {
	test('each deletion is wrapped with its number, and its hint if it has one', () => {
		assert.equal(highlightClozes('A {{c1::queue::FIFO}} and {{c1::stack}}.'), `A ${cloze(1, 'queue', 'FIFO')} and ${cloze(1, 'stack')}.`);
	});

	test('formatting inside a deletion is kept', () => {
		assert.equal(formatFieldHtml('A {{c1::**queue**}}', []), `A ${cloze(1, '<strong>queue</strong>')}`);
	});

	test('broken cloze markup is shown as written', () => {
		assert.equal(highlightClozes('A {{c1::queue'), 'A {{c1::queue');
	});

	test('fields go through the export\'s conversion, so raw HTML stays text', () => {
		assert.equal(formatFieldHtml('Use <b>this</b> and *that*', []), 'Use &lt;b&gt;this&lt;/b&gt; and <em>that</em>');
	});

	test('an image keeps its diagram id as its alt text, for the review to find in the vault', () => {
		assert.equal(formatFieldHtml('{{image:Diagrams/mse.png}}', ['Diagrams/mse.png']), '<img src="Diagrams/mse.png" alt="Diagrams/mse.png">');
	});

	test('maths keeps the \\( \\) and \\[ \\] forms Anki gets', () => {
		assert.equal(formatFieldHtml('Let $x^2$ be', []), 'Let \\(x^2\\) be');
	});
});

describe('maths in review fields', () => {
	test('text and inline and display maths are split apart, in order', () => {
		assert.deepEqual(mathParts('Let \\(x^2\\) be \\[E = mc^2\\] here'), [
			{ text: 'Let ' }, { tex: 'x^2', display: false }, { text: ' be ' }, { tex: 'E = mc^2', display: true }, { text: ' here' },
		]);
	});

	test('text without maths is one part', () => {
		assert.deepEqual(mathParts('It costs $5'), [{ text: 'It costs $5' }]);
	});
});
