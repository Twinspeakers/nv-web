import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

const isGitHubActions = process.env.GITHUB_ACTIONS === "true";
const repository = process.env.GITHUB_REPOSITORY?.split("/")[1];
const repositoryOwner = process.env.GITHUB_REPOSITORY_OWNER;

export default defineConfig({
  integrations: [tailwind()],
  site: process.env.SITE_URL ?? (isGitHubActions && repositoryOwner ? `https://${repositoryOwner}.github.io` : "https://inventory.app"),
  base: process.env.BASE_PATH ?? (isGitHubActions && repository ? `/${repository}` : "/"),
});
