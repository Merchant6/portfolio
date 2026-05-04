import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

function getGitHubPagesBase() {
  const repository = process.env.GITHUB_REPOSITORY;

  if (!repository) {
    return "/";
  }

  const repoName = repository.split("/")[1];
  return repoName.endsWith(".github.io") ? "/" : `/${repoName}/`;
}

export default defineConfig({
  base: getGitHubPagesBase(),
  plugins: [react()],
});
