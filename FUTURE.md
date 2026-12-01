# Auto Anki — Future features

> Ideas that may come to Auto Anki later. None of them is scheduled, and any of them may change or
> be dropped. If one matters to you, say so in an [issue](https://github.com/cadrianxyz/obsidian-auto-anki/issues).

## Folder runs

Make cards from every note in a folder in one go. You would pick which notes to send, then watch
the run in a progress window: each note's status, a retry for a note that failed, and a way to
stop the run. You could review and add finished notes while the rest are still generating. Notes
could be left out of folder runs with tags you choose, and decks the notes need that Anki doesn't
have yet could be created first, if you ask.

You would also be able to right-click a note or a folder in the file explorer to make cards
from it.

## More AI providers

Today Auto Anki works with OpenAI and Claude, and you connect each one once. This would add:

- Other hosted providers, such as Gemini, xAI, Mistral, DeepSeek, Groq and OpenRouter.
- Models running on your own computer, through Ollama, LM Studio, llama.cpp or vLLM, with no API
  key needed.
- Any other OpenAI- or Anthropic-compatible service, by typing its address. That would also cover
  a company proxy, or OpenAI's EU address.
- A second connection to the same provider, such as a work account, under its own name.

## Seeing which notes already have cards

Auto Anki doesn't keep track of which notes you've already made cards from. With this, the status
bar would show whether the open note has cards and whether it has changed since. A folder run
would tick only new or changed notes. Generating again for a changed note would make cards only
for what's new, and a renamed or moved note would keep its cards.

## Choosing a deck with AI

Ask the AI which of your decks fits a note. This would send the note and your deck names to the
AI provider, so it would be off unless you turn it on. *Sort by name match* in **Deck Selection**
may already cover most of the need.

## Auto Anki in your language

The plugin's settings, dialogs and messages are in English only. This would show them in
Obsidian's own language, falling back to English for anything not yet translated. Your cards are
already written in your note's language, or the one you ask for in **Extra instructions**, and
that wouldn't change.

## Other ideas

| Idea | Notes |
|---|---|
| Mobile | AnkiConnect only runs on desktop. Supporting AnkiDroid would be a separate project |
| Regenerating a note's cards in the review window, with any model | The new cards would appear beside the first ones, so you could pick from both |
| Previewing cards with your note type's own templates and styling | You would see each card's front and back as Anki shows them, not just its fields |
| Choosing which kinds of cards to include in a run (cloze, comparisons, "why" questions, diagram cards…) | Only where the note supports them, so a run never pads with cards that don't fit. Meanwhile, **Instructions for this run** can steer a run |
| Trying your own card-writing instructions on a sample note | So you can see what an edit does before using it on your notes |
| Seeing what you changed in the card-writing instructions, compared with the default | Most useful when an update improves the default and you've edited yours |
| AWS Bedrock and Google Vertex | They need a different kind of sign-in than a pasted key. A gateway such as OpenRouter could reach them, once more providers are supported |
| Anki image occlusion | It needs its own note type. Diagram cards cover the common case |
| Understanding animated GIFs | Today only a GIF's first frame is sent to the AI, though Anki keeps the whole animation |
| Including embedded notes (`![[Other note]]`) in what's sent | It would change what "the note" means |
| Sending Excalidraw drawings, canvases and embedded PDF pages | They're skipped today, and both dialogs say so. Each would need turning into an image first |
| Splitting a long note into parts | Held off: a whole note fits easily in what current models accept, and splitting loses context and repeats cards. Selecting part of a note already makes cards from just that part |
| Choosing how many notes a folder run sends at once | For people who know their provider's limits and want faster runs |
| Cheaper batch requests for folder runs | Results can take hours, which doesn't fit reviewing cards before they're added |
