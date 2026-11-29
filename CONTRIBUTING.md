# Contributing

## Development

Requires Node.js 24, the version the release workflow uses.

```bash
npm install
npm run dev     # rebuilds main.js on every change
npm run build   # type-checks, then makes a production build
npm run lint    # checks the code with ESLint, including Obsidian's own plugin-review rules
npm test        # runs the tests
```

The tests (in `test/`) load the plugin in Node against a stand-in for Obsidian, with a fake Keychain, fake OpenAI and Claude APIs and a fake AnkiConnect, so they need no vault, no API key and no Anki. They cover moving the API key out of `data.json` (including synced vaults and a Keychain that fails), reading settings saved by every earlier version, the export flow with its error messages, image handling and field rendering.

To test in a vault, point `OBSIDIAN_PLUGIN_DIR` at the plugin's folder inside that vault. Every build is then copied there (`main.js`, `manifest.json`, `styles.css`):

```bash
OBSIDIAN_PLUGIN_DIR=~/path/to/vault/.obsidian/plugins/auto-anki npm run dev
```

Then reload the plugin in Obsidian (Settings > Community Plugins), or install the [Hot Reload](https://github.com/pjeby/hot-reload) plugin to have it reloaded after every build.

## Pull requests

Open an [issue](https://github.com/cadrianxyz/obsidian-auto-anki/issues) first, so we can agree on the change before you write code. Then open a pull request against `master` and link the issue.

Before you open the pull request:

- Run `npm run build`, `npm run lint` and `npm test`.
- For a feature or fix, write the title in terms of what people can do or what now works. For example: `fix: keep images when sending cards to Anki`. Use `feat:` for a new feature and `fix:` for a bug fix.

## Releasing

Squash-merge feature and fix PRs into `master` using the PR title as the commit title. When the owner merges a change, release-please opens or updates a release PR with the version bump and draft notes.

In the release PR, review the version and notes. If `minAppVersion` changed in `manifest.json`, add `"<new plugin version>": "<minimum Obsidian version>"` to `versions.json`. You can polish the notes in `CHANGELOG.md` just before merging; if another change lands first, check the refreshed draft again.

Merge the release PR as the repository owner. The workflow tests and builds the plugin, attaches the files to a draft GitHub release, and publishes it with that version’s changelog notes. No manual tag or second copy of the notes is needed. If the build or upload fails, rerun the failed jobs, not the whole workflow.

**Repository setup:** In **Settings → Actions → General**, enable **Allow GitHub Actions to create and approve pull requests**. Keep `master` restricted to maintainer merges. If a tag ruleset limits who can create version tags, it must also allow the release workflow to create them.
