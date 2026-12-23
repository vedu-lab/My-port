import { useCallback, useEffect, useState } from 'react';
import { CURATED_OVERLAYS, REPOS_SNAPSHOT } from '../data/reposSnapshot';
import { RepoItem } from '../types/portfolio';

interface GitHubApiRepo {
  name: string;
  full_name: string;
  owner: { login: string };
  description: string | null;
  html_url: string;
  homepage: string | null;
  fork: boolean;
  archived: boolean;
  size: number;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  topics?: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
}

export type SyncStatus = 'loading' | 'live' | 'snapshot';

const EXTRA_COLLABS = ['raonishanth2000-hub/aerogrid'];
const CACHE_KEY = 'devsync_github_repos_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

function mapApiRepo(raw: GitHubApiRepo, existing?: RepoItem, isCollab = false): RepoItem {
  const overlay = CURATED_OVERLAYS[raw.full_name];
  return {
    id: raw.full_name,
    name: raw.name,
    fullName: raw.full_name,
    owner: raw.owner.login,
    description:
      overlay?.description ||
      raw.description ||
      existing?.description ||
      (raw.size === 0 ? 'Empty repository placeholder.' : 'Public GitHub repository.'),
    url: raw.html_url,
    homepageUrl: raw.homepage || existing?.homepageUrl || null,
    isFork: raw.fork,
    isCollab,
    isArchived: raw.archived,
    isEmpty: raw.size === 0 && !raw.fork,
    primaryLanguage: raw.language || existing?.primaryLanguage || null,
    languages: existing?.languages?.length
      ? existing.languages
      : raw.language
        ? [{ name: raw.language, bytes: 1 }]
        : [],
    stars: raw.stargazers_count,
    forks: raw.forks_count,
    topics: raw.topics?.length ? raw.topics : existing?.topics || [],
    createdAt: raw.created_at,
    updatedAt: raw.updated_at,
    pushedAt: raw.pushed_at,
    featured: overlay?.featured,
    badge: overlay?.badge,
    tagline: overlay?.tagline,
    highlights: overlay?.highlights,
    visualTheme: overlay?.visualTheme,
  };
}

export function useGitHubRepos(username: string) {
  const [repos, setRepos] = useState<RepoItem[]>(REPOS_SNAPSHOT);
  const [status, setStatus] = useState<SyncStatus>('loading');
  const [lastSynced, setLastSynced] = useState<Date | null>(null);
  const [followers, setFollowers] = useState<number>(2);

  const sync = useCallback(
    async (force = false) => {
      if (!force) {
        try {
          const cachedRaw = localStorage.getItem(CACHE_KEY);
          if (cachedRaw) {
            const cached = JSON.parse(cachedRaw) as {
              timestamp: number;
              repos: RepoItem[];
              followers: number;
            };
            if (Date.now() - cached.timestamp < CACHE_TTL_MS && cached.repos.length > 0) {
              setRepos(cached.repos);
              setFollowers(cached.followers);
              setLastSynced(new Date(cached.timestamp));
              setStatus('live');
              return;
            }
          }
        } catch {
          // Ignore storage errors
        }
      }

      setStatus('loading');
      try {
        const snapshotById = new Map(REPOS_SNAPSHOT.map((r) => [r.id, r]));

        const [userRes, reposRes, ...collabResList] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=pushed`),
          ...EXTRA_COLLABS.map((fullName) => fetch(`https://api.github.com/repos/${fullName}`)),
        ]);

        if (!reposRes.ok) {
          throw new Error(`GitHub API returned ${reposRes.status}`);
        }

        const userRepos = (await reposRes.json()) as GitHubApiRepo[];
        const merged = userRepos.map((r) => mapApiRepo(r, snapshotById.get(r.full_name), false));

        for (const res of collabResList) {
          if (res.ok) {
            const raw = (await res.json()) as GitHubApiRepo;
            if (!merged.some((item) => item.id === raw.full_name)) {
              merged.push(mapApiRepo(raw, snapshotById.get(raw.full_name), true));
            }
          } else {
            const fallback = REPOS_SNAPSHOT.find((r) => r.isCollab);
            if (fallback && !merged.some((item) => item.id === fallback.id)) {
              merged.push(fallback);
            }
          }
        }

        let followerCount = 2;
        if (userRes.ok) {
          const userData = (await userRes.json()) as { followers?: number };
          if (typeof userData.followers === 'number') {
            followerCount = userData.followers;
          }
        }

        // Put featured first in curated order, then most recently pushed
        const featuredOrder = Object.keys(CURATED_OVERLAYS);
        merged.sort((a, b) => {
          const ai = featuredOrder.indexOf(a.id);
          const bi = featuredOrder.indexOf(b.id);
          if (ai !== -1 && bi !== -1) return ai - bi;
          if (ai !== -1) return -1;
          if (bi !== -1) return 1;
          return new Date(b.pushedAt).getTime() - new Date(a.pushedAt).getTime();
        });

        const now = Date.now();
        setRepos(merged);
        setFollowers(followerCount);
        setLastSynced(new Date(now));
        setStatus('live');

        try {
          localStorage.setItem(
            CACHE_KEY,
            JSON.stringify({ timestamp: now, repos: merged, followers: followerCount }),
          );
        } catch {
          // Ignore storage quota errors
        }
      } catch {
        setRepos(REPOS_SNAPSHOT);
        setStatus('snapshot');
      }
    },
    [username],
  );

  useEffect(() => {
    sync(false);
  }, [sync]);

  return { repos, status, lastSynced, followers, refresh: () => sync(true) };
}
