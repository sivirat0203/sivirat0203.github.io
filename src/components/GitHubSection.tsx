import { motion } from "framer-motion";
import {
  AlertCircle,
  Code,
  ExternalLink,
  GitFork,
  Github,
  RefreshCw,
  Star,
} from "lucide-react";
import { useCallback, useEffect, useState } from "react";
import {
  PERSONAL_INFO,
  VERIFIED_GITHUB_REPOS,
  type GitHubRepoFallback,
} from "../data/portfolioData";
import { SectionHeading } from "./SectionHeading";

interface GitHubProfile {
  login: string;
  name: string | null;
  avatar_url: string;
  html_url: string;
  public_repos: number;
  followers: number;
  following: number;
}

interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  topics?: string[];
}

function formatUpdatedDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }).format(new Date(iso));
  } catch {
    return iso.slice(0, 10);
  }
}

export function GitHubSection() {
  const [profile, setProfile] = useState<GitHubProfile | null>(null);
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const loadGitHubData = useCallback(async (signal?: AbortSignal, bypassCache = false) => {
    setLoading(true);
    setErrorMsg(null);

    const cacheKey = `gh_portfolio_${PERSONAL_INFO.githubUsername}`;
    if (!bypassCache) {
      try {
        const cached = sessionStorage.getItem(cacheKey);
        if (cached) {
          const parsed = JSON.parse(cached) as {
            ts: number;
            profile: GitHubProfile;
            repos: GitHubRepo[];
          };
          if (Date.now() - parsed.ts < 10 * 60 * 1000) {
            setProfile(parsed.profile);
            setRepos(parsed.repos);
            setLoading(false);
            return;
          }
        }
      } catch {
        // Ignore storage read restrictions
      }
    }

    try {
      const headers = { Accept: "application/vnd.github+json" };
      const [userRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${PERSONAL_INFO.githubUsername}`, {
          headers,
          signal,
        }),
        fetch(
          `https://api.github.com/users/${PERSONAL_INFO.githubUsername}/repos?sort=updated&per_page=10`,
          { headers, signal }
        ),
      ]);

      if (!userRes.ok || !reposRes.ok) {
        const failedRes = !userRes.ok ? userRes : reposRes;
        if (failedRes.status === 403) {
          throw new Error("GitHub public API rate limit reached for this network (HTTP 403).");
        }
        throw new Error(`GitHub API responded with status ${failedRes.status}.`);
      }

      const userData: GitHubProfile = await userRes.json();
      const repoData: GitHubRepo[] = await reposRes.json();
      const normalizedRepos = Array.isArray(repoData) ? repoData : [];

      setProfile(userData);
      setRepos(normalizedRepos);

      try {
        sessionStorage.setItem(
          cacheKey,
          JSON.stringify({ ts: Date.now(), profile: userData, repos: normalizedRepos })
        );
      } catch {
        // Ignore storage write errors
      }
    } catch (err) {
      if ((err as Error).name === "AbortError") return;
      const reason =
        err instanceof Error ? err.message : "Unable to reach GitHub REST API right now.";
      setErrorMsg(reason);
      setRepos(
        VERIFIED_GITHUB_REPOS.map((r: GitHubRepoFallback) => ({
          ...r,
        }))
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    void loadGitHubData(controller.signal);
    return () => controller.abort();
  }, [loadGitHubData]);

  return (
    <section id="github" className="relative border-t border-soft-grey/10 bg-rich-black py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="GitHub Integration"
            title="Live Public Repositories"
            subtitle={`Connected directly to the GitHub REST API for @${PERSONAL_INFO.githubUsername} to showcase verified coding exercises and academic programming repositories.`}
            icon={<Github className="h-3.5 w-3.5" />}
          />

          <div className="mb-10 flex items-center gap-3">
            <button
              type="button"
              onClick={() => void loadGitHubData(undefined, true)}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-xl border border-soft-grey/25 bg-charcoal px-4 py-2.5 text-xs font-semibold text-pure-white transition-colors hover:border-royal-red hover:text-crimson disabled:opacity-60"
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin text-crimson" : ""}`}
                aria-hidden="true"
              />
              <span>{loading ? "Syncing..." : "Refresh API"}</span>
            </button>

            <a
              href={PERSONAL_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-crimson-gradient px-4 py-2.5 text-xs font-semibold text-pure-white shadow-crimson-glow transition-all hover:shadow-crimson-intense"
            >
              <span>View Profile</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Profile Summary Strip */}
        <div className="glass-panel mb-6 flex flex-col gap-4 rounded-2xl p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {profile?.avatar_url ? (
              <img
                src={profile.avatar_url}
                alt={`${PERSONAL_INFO.githubUsername} GitHub avatar`}
                className="h-12 w-12 rounded-xl border border-royal-red/50 object-cover"
              />
            ) : (
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-royal-red/40 bg-charcoal text-crimson">
                <Github className="h-6 w-6" aria-hidden="true" />
              </div>
            )}
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="font-display text-lg font-bold text-pure-white">
                  @{profile?.login ?? PERSONAL_INFO.githubUsername}
                </h3>
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] ${
                    errorMsg
                      ? "border border-royal-red/45 bg-royal-red/15 text-pure-white"
                      : "border border-electric-blue/45 bg-deep-navy/80 text-pure-white"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      errorMsg ? "bg-crimson" : "bg-electric-blue"
                    }`}
                  />
                  {loading ? "Connecting..." : errorMsg ? "Verified Snapshot" : "Live GitHub API"}
                </span>
              </div>
              <p className="mt-0.5 text-xs text-soft-grey">{PERSONAL_INFO.githubUrl}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <div className="rounded-lg border border-soft-grey/15 bg-rich-black px-3.5 py-2 text-pure-white">
              Public Repos:{" "}
              <span className="font-bold text-crimson">
                {profile?.public_repos ?? repos.length}
              </span>
            </div>
            {profile && (
              <div className="rounded-lg border border-soft-grey/15 bg-rich-black px-3.5 py-2 text-pure-white">
                Followers: <span className="font-bold text-electric-blue">{profile.followers}</span>
              </div>
            )}
          </div>
        </div>

        {/* Graceful API Error Notice */}
        {errorMsg && (
          <div
            role="status"
            className="mb-6 flex items-start gap-3 rounded-xl border border-royal-red/45 bg-royal-red/10 p-4 text-xs text-pure-white sm:text-sm"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-crimson" aria-hidden="true" />
            <div>
              <p className="font-semibold">Live GitHub API request unavailable ({errorMsg})</p>
              <p className="mt-1 text-soft-grey">
                Showing verified repository records for{" "}
                <span className="font-mono text-pure-white">@{PERSONAL_INFO.githubUsername}</span>.
                Click Refresh API or visit GitHub directly to check live updates.
              </p>
            </div>
          </div>
        )}

        {/* Loading Skeletons */}
        {loading && (
          <div className="grid gap-5 md:grid-cols-2">
            {[0, 1].map((slot) => (
              <div
                key={slot}
                className="glass-panel h-48 animate-pulse rounded-2xl border-soft-grey/15 p-6"
              >
                <div className="h-5 w-48 rounded bg-charcoal" />
                <div className="mt-4 h-3.5 w-full rounded bg-charcoal" />
                <div className="mt-2 h-3.5 w-3/4 rounded bg-charcoal" />
                <div className="mt-8 flex gap-3">
                  <div className="h-6 w-16 rounded bg-charcoal" />
                  <div className="h-6 w-24 rounded bg-charcoal" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Repository Cards */}
        {!loading && (
          <div className="grid gap-5 md:grid-cols-2">
            {repos.map((repo, idx) => (
              <motion.article
                key={repo.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="glass-panel glass-panel-hover flex flex-col justify-between rounded-2xl p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-royal-red/40 bg-royal-red/15 text-crimson">
                        <Code className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <h3 className="font-display text-lg font-bold text-pure-white break-all">
                        {repo.name}
                      </h3>
                    </div>
                    <a
                      href={repo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${repo.name} repository on GitHub`}
                      className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-soft-grey/20 bg-rich-black px-3 py-1.5 text-xs font-medium text-pure-white transition-colors hover:border-royal-red hover:text-crimson"
                    >
                      <span>Repo</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-soft-grey">
                    {repo.description || "Public repository hosted under @sivirat0203."}
                  </p>

                  {repo.topics && repo.topics.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {repo.topics.slice(0, 5).map((topic) => (
                        <span
                          key={topic}
                          className="rounded-md border border-electric-blue/30 bg-deep-navy/60 px-2 py-0.5 font-mono text-[11px] text-pure-white"
                        >
                          #{topic}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-soft-grey/15 pt-4 font-mono text-xs text-soft-grey">
                  <div className="flex items-center gap-4">
                    {repo.language && (
                      <span className="inline-flex items-center gap-1.5 text-pure-white">
                        <span className="h-2.5 w-2.5 rounded-full bg-crimson" />
                        {repo.language}
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 text-electric-blue" aria-hidden="true" />
                      {repo.stargazers_count}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <GitFork className="h-3.5 w-3.5 text-soft-grey" aria-hidden="true" />
                      {repo.forks_count}
                    </span>
                  </div>
                  <span>Updated {formatUpdatedDate(repo.updated_at)}</span>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
