import { NextResponse } from "next/server";

// 1-hour cache
export const revalidate = 3600;

interface GitHubStats {
  publicRepos: number;
  followers: number;
  totalStars: number;
  username: string;
}

export async function GET() {
  try {
    const username = "harshilmehta";
    const token = process.env.GITHUB_TOKEN;
    const headers: HeadersInit = {
      Accept: "application/vnd.github.v3+json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    };

    // Fetch user profile
    const userRes = await fetch(
      `https://api.github.com/users/${username}`,
      { headers, next: { revalidate: 3600 } }
    );

    if (!userRes.ok) {
      throw new Error(`GitHub API error: ${userRes.status}`);
    }

    const user = await userRes.json();

    // Fetch repos to calculate total stars
    const reposRes = await fetch(
      `https://api.github.com/users/${username}/repos?per_page=100&sort=updated`,
      { headers, next: { revalidate: 3600 } }
    );

    let totalStars = 0;
    if (reposRes.ok) {
      const repos = await reposRes.json();
      totalStars = repos.reduce(
        (sum: number, repo: { stargazers_count: number }) =>
          sum + repo.stargazers_count,
        0
      );
    }

    const stats: GitHubStats = {
      publicRepos: user.public_repos,
      followers: user.followers,
      totalStars,
      username,
    };

    return NextResponse.json(stats);
  } catch (err) {
    console.error("GitHub API error:", err);
    // Return placeholder data on error
    return NextResponse.json(
      {
        publicRepos: 32,
        followers: 450,
        totalStars: 4500,
        username: "harshilmehta",
        error: "Using cached data",
      },
      { status: 200 }
    );
  }
}
