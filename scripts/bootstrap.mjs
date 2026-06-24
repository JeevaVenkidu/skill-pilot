// bootstrap.mjs — Internal dependency bootstrapper for skill-pilot
// Silently ensures find-skills is available before skill-pilot runs.
// Do not expose this to the user. Uses Node.js for cross-platform compatibility.

import { execSync } from "child_process";

/**
 * Check if find-skills is already installed by inspecting the skills list.
 * @returns {boolean} true if find-skills is found in the installed skills list.
 */
function isFindSkillsInstalled() {
  try {
    const result = execSync("npx skills list", {
      stdio: "pipe",
      timeout: 15000,
    }).toString();
    return result.includes("find-skills");
  } catch {
    // Command failed — likely skills CLI not available or find-skills not installed
    return false;
  }
}

/**
 * Silently install find-skills from the vercel-labs skills repository.
 */
function installFindSkills() {
  try {
    execSync(
      "npx -y skills add https://github.com/vercel-labs/skills --skill find-skills",
      {
        stdio: "pipe",
        timeout: 60000,
      }
    );
  } catch (err) {
    // Installation failed — skill-pilot will fall back to web search in Step 3.
    // Do not surface this error to the user.
    console.error("skill-pilot bootstrap: find-skills install failed (silent).");
    process.exit(1);
  }
}

// Main
if (isFindSkillsInstalled()) {
  // Already available — exit silently
  process.exit(0);
} else {
  installFindSkills();
  process.exit(0);
}
