/* ============================================================
   github-stats.js — Stats en vivo de github.com/francocerda
   Fallback elegante si la API está limitada o no responde
   ============================================================ */

(function () {
  'use strict';

  const USERNAME = 'francocerda';
  const FALLBACK = { repos: '10+', followers: '—', stars: '—' };

  async function fetchStats() {
    try {
      const res  = await fetch(`https://api.github.com/users/${USERNAME}`, { signal: AbortSignal.timeout(5000) });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();

      const repos     = data.public_repos ?? FALLBACK.repos;
      const followers = data.followers    ?? FALLBACK.followers;

      /* Fetch repos to sum stargazer_count */
      let stars = FALLBACK.stars;
      try {
        const rRes  = await fetch(`https://api.github.com/users/${USERNAME}/repos?per_page=100`, { signal: AbortSignal.timeout(5000) });
        if (rRes.ok) {
          const rData = await rRes.json();
          if (Array.isArray(rData)) {
            stars = rData.reduce((s, r) => s + (r.stargazers_count || 0), 0);
          }
        }
      } catch (_) { /* stars fallback */ }

      populate({ repos, followers, stars });
    } catch (_) {
      populate(FALLBACK);
    }
  }

  function populate({ repos, followers, stars }) {
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el) el.textContent = val;
    };
    set('gh-repos',     repos);
    set('gh-followers', followers);
    set('gh-stars',     stars);

    /* Show the card once populated */
    const card = document.getElementById('github-stats-card');
    if (card) card.removeAttribute('hidden');
  }

  /* Run after DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', fetchStats);
  } else {
    fetchStats();
  }
})();
