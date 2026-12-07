#!/usr/bin/env node
// Entry point. Every agent's MCP config spawns this compiled file; the old
// bin/tcc.js shim is gone so there is no JavaScript in the repo outside dist/.
import { main } from "./cli.js"

main(process.argv.slice(2)).catch((err: unknown) => {
  process.stderr.write(`tcc: ${(err as Error)?.stack || String(err)}\n`)
  process.exit(1)
})
