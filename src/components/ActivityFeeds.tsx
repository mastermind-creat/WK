import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Github, Star, GitFork, Users, BookMarked, ExternalLink, Activity } from 'lucide-react';
import { profile } from '../data/portfolio';

interface GitHubUser {
    public_repos: number;
    followers: number;
    following: number;
    html_url: string;
}

interface GitHubRepo {
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    updated_at: string;
}

const ActivityFeeds = () => {
    const [user, setUser] = useState<GitHubUser | null>(null);
    const [repos, setRepos] = useState<GitHubRepo[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);

    useEffect(() => {
        const controller = new AbortController();

        async function loadGitHub() {
            try {
                const [userRes, reposRes] = await Promise.all([
                    fetch(`https://api.github.com/users/${profile.githubUsername}`, { signal: controller.signal }),
                    fetch(`https://api.github.com/users/${profile.githubUsername}/repos?sort=updated&per_page=30`, {
                        signal: controller.signal,
                    }),
                ]);

                if (!userRes.ok || !reposRes.ok) {
                    throw new Error('GitHub API limit reached');
                }

                const userData: GitHubUser = await userRes.json();
                const reposData: GitHubRepo[] = await reposRes.json();

                setUser(userData);
                setRepos(reposData);
                setError(false);
            } catch (err) {
                if ((err as Error).name !== 'AbortError') {
                    setError(true);
                }
            } finally {
                setLoading(false);
            }
        }

        loadGitHub();
        return () => controller.abort();
    }, []);

    const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
    const totalForks = repos.reduce((sum, r) => sum + r.forks_count, 0);

    const topLanguages = Object.entries(
        repos.reduce<Record<string, number>>((acc, r) => {
            if (r.language) acc[r.language] = (acc[r.language] || 0) + 1;
            return acc;
        }, {})
    )
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);

    const recentRepos = repos.slice(0, 4);

    const totalReposCount = user ? Math.max(profile.totalRepos, user.public_repos) : profile.totalRepos;

    const stats = [
        { icon: BookMarked, label: 'Total Repos', value: String(totalReposCount), alwaysReady: true },
        { icon: Star, label: 'GitHub Stars', value: user ? String(totalStars) : '—', alwaysReady: false },
        { icon: GitFork, label: 'Forks', value: user ? String(totalForks) : '—', alwaysReady: false },
        { icon: Users, label: 'Followers', value: user ? String(user.followers) : '—', alwaysReady: false },
    ];

    return (
        <section id="feeds" className="section-padding relative overflow-hidden" style={{ backgroundColor: 'var(--bg-main)' }}>
            <div className="container-custom relative z-10">
                <motion.div
                    className="text-center mb-12 md:mb-16"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <div
                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass border mb-4"
                        style={{ borderColor: 'var(--border-main)' }}
                    >
                        <Activity className="w-3.5 h-3.5 text-primary-500" />
                        <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                            Live from GitHub
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-5xl font-black mb-3 gradient-text">Open Source Activity</h2>
                    <p className="max-w-xl mx-auto text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                        {profile.totalRepos} total repositories (public &amp; private) and recent public activity from @{profile.githubUsername}.
                    </p>
                </motion.div>

                <div className="grid lg:grid-cols-12 gap-6">
                    {/* Contribution Graph */}
                    <div
                        className="lg:col-span-7 glass rounded-3xl p-6 md:p-8 border flex flex-col justify-between"
                        style={{ borderColor: 'var(--border-main)', backgroundColor: 'var(--bg-surface)' }}
                    >
                        <div className="flex items-center justify-between gap-4 mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-primary-600/10 flex items-center justify-center text-primary-500">
                                    <Github size={20} />
                                </div>
                                <div>
                                    <h3 className="text-base font-black" style={{ color: 'var(--text-main)' }}>Contribution Calendar</h3>
                                    <p className="text-xs" style={{ color: 'var(--text-muted)' }}>@{profile.githubUsername}</p>
                                </div>
                            </div>
                            <a
                                href={profile.socials.github}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-xs font-bold text-primary-500 hover:text-primary-400 inline-flex items-center gap-1"
                            >
                                Profile <ExternalLink size={13} />
                            </a>
                        </div>

                        <div className="overflow-x-auto rounded-xl p-3 bg-white dark:bg-zinc-950 border" style={{ borderColor: 'var(--border-main)' }}>
                            <img
                                src={`https://ghchart.rshah.org/e11d48/${profile.githubUsername}`}
                                alt={`GitHub contributions for ${profile.githubUsername}`}
                                loading="lazy"
                                className="min-w-[600px] w-full h-auto"
                            />
                        </div>

                        {topLanguages.length > 0 && (
                            <div className="flex flex-wrap items-center gap-2 mt-6">
                                <span className="text-[11px] font-bold uppercase tracking-wider mr-1" style={{ color: 'var(--text-muted)' }}>
                                    Top Languages:
                                </span>
                                {topLanguages.map(([lang, count]) => (
                                    <span
                                        key={lang}
                                        className="px-3 py-1 rounded-full text-xs font-medium border"
                                        style={{ borderColor: 'var(--border-main)', color: 'var(--text-main)', backgroundColor: 'var(--bg-main)' }}
                                    >
                                        {lang} <span className="text-primary-500 font-bold">({count})</span>
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>

                    {/* Live Stats Grid */}
                    <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                        {stats.map((stat) => (
                            <div
                                key={stat.label}
                                className="glass rounded-3xl p-5 flex flex-col items-center justify-center text-center border"
                                style={{ borderColor: 'var(--border-main)', backgroundColor: 'var(--bg-surface)' }}
                            >
                                <div className="w-11 h-11 rounded-xl bg-primary-600/10 flex items-center justify-center mb-3 text-primary-500">
                                    <stat.icon size={20} />
                                </div>
                                <div className="text-2xl md:text-3xl font-black mb-1" style={{ color: 'var(--text-main)' }}>
                                    {loading && !stat.alwaysReady ? '...' : stat.value}
                                </div>
                                <div className="text-[11px] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Recent Public Repositories */}
                {!loading && !error && recentRepos.length > 0 && (
                    <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {recentRepos.map((repo) => (
                            <a
                                key={repo.id}
                                href={repo.html_url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-5 rounded-2xl border hover:border-primary-500/50 transition-colors flex flex-col justify-between gap-3"
                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-main)' }}
                            >
                                <div>
                                    <div className="flex items-center justify-between gap-2 mb-1.5">
                                        <span className="font-bold text-sm truncate" style={{ color: 'var(--text-main)' }}>{repo.name}</span>
                                        <ExternalLink size={13} className="text-primary-500 shrink-0" />
                                    </div>
                                    <p className="text-xs line-clamp-2" style={{ color: 'var(--text-muted)' }}>
                                        {repo.description || 'Public GitHub repository.'}
                                    </p>
                                </div>
                                <div className="flex items-center justify-between text-[11px]" style={{ color: 'var(--text-muted)' }}>
                                    <span>{repo.language || 'Code'}</span>
                                    <span className="inline-flex items-center gap-1">
                                        <Star size={11} className="text-amber-500" /> {repo.stargazers_count}
                                    </span>
                                </div>
                            </a>
                        ))}
                    </div>
                )}

                {error && (
                    <p className="text-center text-xs mt-4" style={{ color: 'var(--text-muted)' }}>
                        Live repository metrics are temporarily unavailable (GitHub API rate limit). You can still browse all repositories on{' '}
                        <a href={profile.socials.github} target="_blank" rel="noopener noreferrer" className="text-primary-500 font-bold underline">
                            GitHub
                        </a>.
                    </p>
                )}
            </div>
        </section>
    );
};

export default ActivityFeeds;
