# Nodarama Amp-Cable

Your AI works on your own computer: it reads and records code changes with Verbatim and runs your automations with Atelier. Every change is recorded and reversible.

Amp-Cable connects Claude to Nodarama's local apps on your machine. Claude can read files in your active Verbatim project, search and trace code, read Verbatim's History, and send Recording Sheets to Verbatim's recorder, which places the change in the right file, keeps a dub, and lets you undo it. While Atelier is running, Claude can also use Atelier's tools.

## Install

In Claude Code:

```
/plugin install nodarama-amp-cable --marketplace NodaramaDeterminedSystemsLimited/amp-cable-claude-plugin
```

## What you need

- Nodarama installed on this computer, with Verbatim open from the Nodarama launcher, on a paid Verbatim plan (BYOI, RYOI or the Lifetime License). Download: https://nodarama.com/coding.html#download · Plans: https://nodarama.com/pricing.html
- Node.js 20 or newer.
- Atelier is optional; its tools appear while it runs.

If Nodarama is installed somewhere other than `C:\Nodarama` (Windows) or `~/Nodarama`, set the environment variable `NODARAMA_HOME` to its folder.

## Tools

| Tool | What it does | Writes? |
|---|---|---|
| `nodarama_status` | Which Nodarama apps are running | No |
| `nodarama_list_contracts`, `nodarama_read_contract` | Read the Recording Contract and other Nodarama guides | No |
| `verbatim_read_project`, `verbatim_read_tree`, `verbatim_read_files` | Read the active project, its file tree and files (with line ranges) | No |
| `verbatim_find_files`, `verbatim_search`, `verbatim_trace` | Find files, search code, trace a symbol | No |
| `verbatim_history` | Read Verbatim's History | No |
| `verbatim_record_sheet` | Send a Recording Sheet to Verbatim's recorder | Yes, through Verbatim's guardrails, with undo |
| `atelier_*` | Atelier's own tools, while Atelier runs | Some |

## Privacy

Amp-Cable runs only on your computer and talks only to Verbatim and Atelier on this computer. It sends nothing to Nodarama: no files, code, chats or usage data. What Claude reads through these tools goes to Anthropic as part of your conversation, under Anthropic's terms. Verbatim records each change and the AI that made it in its local History, which stays on your computer.

Full policy: https://nodarama.com/policy/privacy-policy.html

## Support

info@nodarama.com · https://nodarama.com/

## License

The files in this plugin are MIT licensed (see LICENSE). Nodarama, Verbatim, Atelier and Amp-Cable themselves are not part of this repository.
