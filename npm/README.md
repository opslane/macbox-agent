<p align="center"><img src="https://raw.githubusercontent.com/opslane/macbox-agent/main/logo.png" width="96" alt="macbox"></p>

# macbox

[![Indexed on TensorBlock MCP Index](https://mcp-index.tensorblock.co/v1/servers/github-opslane-macbox-agent-64c6dbe4/badge.svg)](https://www.tensorblock.co/mcp/servers/github-opslane-macbox-agent-64c6dbe4)

**A real Mac for your coding agent.** macbox lets Claude Code, Codex, Cursor, or any MCP
client build, test, run, and tap through native iOS apps on a real Mac in the cloud, from
any machine, including Linux boxes and cloud agent sandboxes.

- **Build and test:** `xcodebuild` and your XCTest and UI tests, on a Mac mini running the
  latest Xcode. Your agent gets the results and the error lines.
- **Run and drive the app:** launch it on the iOS simulator, read what's on screen, tap,
  type, and swipe, so your agent can check its own work.
- **Watch live:** every running app gets a browser link where you can watch and use it too.

Your first **30 minutes of Mac time** are free. No credit card required.
These minutes never expire or renew. We round each job down to whole minutes,
so a 67-second test uses one minute. When you run out, [choose a plan](https://macbox.ai/#pricing)
to keep going. Pro costs $20/month for 400 minutes and Max costs $100/month for 5,000.

## Set up

The quickest way: tell your agent

> Set up macbox by following https://macbox.ai/guide/

Or pick your client:

**Claude Code (plugin: skill + MCP tools)**

```sh
claude plugin marketplace add opslane/macbox-agent
claude plugin install macbox@macbox
```

**Any MCP client** (Codex, Cursor, Claude Desktop, VS Code, ...). Install the CLI and
log in first, as shown below:

```json
{
  "mcpServers": {
    "macbox": { "command": "macbox", "args": ["mcp"] }
  }
}
```

**The CLI** (macOS, Linux or Windows through WSL):

```sh
curl -fsSL https://macbox.ai/install.sh | sh
macbox login
macbox setup      # installs the skill for Claude Code and Codex, and notes in CLAUDE.md / AGENTS.md
```

Log in with `macbox login`, or set `MACBOX_API_KEY` (in a cloud agent, as an environment
secret).

## Try the counter app

[Run a small SwiftUI app and its UI test](https://github.com/opslane/macbox-agent/tree/main/examples/Counter).
Check the upload locally, then build on a remote Mac, tap the increment button
and verify the count on screen. The [MCP setup guide](https://macbox.ai/docs/mcp/)
covers Claude Code, Codex and Cursor. For a local checkout, run the stdio server
where your project and login are available.

## What your agent gets

| MCP tool | CLI | What it does |
|---|---|---|
| `build` | `macbox build` | Build for the iOS simulator (or macOS, for a Mac app) |
| `test` | `macbox test` | Run tests on a fresh simulator; one PASS/FAIL line per test |
| `screenshot` | `macbox screenshot` | Launch the last build and return a picture |
| `run` | `macbox run` | Launch the app and keep it running; returns a live link |
| `describe`, `tap`, `type`, `swipe`, `press_button`, `look` | `macbox ui ...` | Use the running app like a person |
| `stop` | `macbox stop` | End the running app |
| `report_problem` | `macbox feedback` | Tell the macbox team when something on our side is wrong |

For deeper work there is also `macbox mcp --xcode`: Sentry's open-source
[MobileBuildMCP](https://www.mobilebuildmcp.com/) Xcode tools (LLDB debugging, Swift packages,
simulator settings), running on the macbox Mac.

## What you can run

- **Native iOS** — Xcode projects and workspaces, Swift packages, CocoaPods and XcodeGen.
  Run tests and interact with the iOS Simulator. Physical device testing is unavailable.
- **[React Native and Expo](https://macbox.ai/docs/projects/#react-native-and-expo)** — put
  `package.json` and the package manager lockfile at the repository root. Run
  `macbox run` again after JavaScript changes. Flutter is unsupported.
- **macOS** — unsigned builds and tests. Live interaction and screenshots are iOS only.
- **[Preparing for TestFlight](https://macbox.ai/docs/testflight/)** — `macbox build --device-build`
  exports an unsigned iPhone build. The experimental `macbox sign` command runs locally
  on Linux for a single app with basic entitlements. Keep signing credentials off the
  remote Mac. Upload the signed IPA to Apple separately.

## Before uploading

Run `macbox build --dry-run` from your project. The CLI scans the Git checkout,
including new files that Git does not ignore. Check for secrets in `.xcconfig`
files, which can be included even when ignored. [Review the upload rules](https://macbox.ai/docs/projects/#review-the-upload).
Keep the live simulator link private and run `macbox stop` when finished.

Full guide: https://macbox.ai/guide/ · Questions: [Discord](https://discord.gg/zukPCGsTnw)

## This repository

The open parts of macbox: the Claude Code plugin (`.claude-plugin/`, `skills/`, `.mcp.json`),
the `macbox` npm package (`npm/`, which downloads the CLI from api.macbox.build and checks
it against the published SHA256SUMS), and the MCP Registry entry (`server.json`). The macbox
service itself runs on our Macs.

MIT licensed.
