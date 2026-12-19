import test from "node:test"
import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { mkdtempSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"

test("the CLI scans files containing only qualified contracterror attributes", (t) => {
	const dir = mkdtempSync(join(tmpdir(), "codepact-"))
	t.after(() => rmSync(dir, { recursive: true, force: true }))
	const file = join(dir, "router.rs")
	writeFileSync(file, "#[soroban_sdk::contracterror]\npub enum RouterError { PairNotFound = 300 }\n")

	const output = execFileSync(process.execPath, ["bin/codepact.js", "--json", file])
	assert.deepEqual(JSON.parse(output).enums.map(({ name }) => name), ["RouterError"])
})
