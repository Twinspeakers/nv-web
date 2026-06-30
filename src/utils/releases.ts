const RELEASES_API_URL = "https://api.github.com/repos/Twinspeakers/Inventory/releases";
const LATEST_RELEASE_API_URL = `${RELEASES_API_URL}/latest`;
const RELEASES_PAGE_URL = "https://github.com/Twinspeakers/Inventory/releases";

type GitHubReleaseAsset = {
  name: string;
  browser_download_url: string;
  size: number;
  download_count: number;
};

type GitHubRelease = {
  tag_name: string;
  name: string;
  html_url: string;
  body: string;
  published_at: string;
  draft: boolean;
  prerelease: boolean;
  assets: GitHubReleaseAsset[];
};

export type ReleaseAsset = {
  downloadCount: number;
  name: string;
  sizeBytes: number;
  url: string;
};

export type ReleaseSummary = {
  body: string;
  exeAsset: ReleaseAsset | null;
  htmlUrl: string;
  msiAsset: ReleaseAsset | null;
  name: string;
  publishedAt: string;
  tagName: string;
};

async function fetchGitHubJson<T>(url: string) {
  const response = await fetch(url, {
    headers: {
      Accept: "application/vnd.github+json",
      "User-Agent": "inventory-website",
    },
  });

  if (!response.ok) {
    throw new Error(`GitHub request failed with ${response.status} for ${url}`);
  }

  return (await response.json()) as T;
}

function normalizeAsset(asset: GitHubReleaseAsset): ReleaseAsset {
  return {
    downloadCount: asset.download_count,
    name: asset.name,
    sizeBytes: asset.size,
    url: asset.browser_download_url,
  };
}

function findAsset(assets: GitHubReleaseAsset[], extension: ".exe" | ".msi") {
  const asset = assets.find((item) => item.name.toLowerCase().endsWith(extension));

  return asset ? normalizeAsset(asset) : null;
}

function normalizeRelease(release: GitHubRelease): ReleaseSummary {
  return {
    body: release.body,
    exeAsset: findAsset(release.assets, ".exe"),
    htmlUrl: release.html_url,
    msiAsset: findAsset(release.assets, ".msi"),
    name: release.name,
    publishedAt: release.published_at,
    tagName: release.tag_name,
  };
}

export function getReleasesPageUrl() {
  return RELEASES_PAGE_URL;
}

export async function getLatestRelease() {
  try {
    const release = await fetchGitHubJson<GitHubRelease>(LATEST_RELEASE_API_URL);

    return normalizeRelease(release);
  } catch (error) {
    console.error("Failed to fetch latest Inventory release.", error);
    return null;
  }
}

export async function getPublishedReleases() {
  try {
    const releases = await fetchGitHubJson<GitHubRelease[]>(RELEASES_API_URL);

    return releases
      .filter((release) => !release.draft)
      .map(normalizeRelease);
  } catch (error) {
    console.error("Failed to fetch Inventory releases.", error);
    return [];
  }
}
