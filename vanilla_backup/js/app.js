// ===== INSPIRA — Main Application Logic =====

document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initPage();
});

// ===== NAVBAR =====
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Mobile toggle
  const toggle = document.getElementById('mobileToggle');
  const links = document.getElementById('navLinks');
  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.style.display = links.style.display === 'flex' ? 'none' : 'flex';
      if (window.innerWidth <= 768) {
        links.style.flexDirection = 'column';
        links.style.position = 'absolute';
        links.style.top = '64px';
        links.style.left = '0';
        links.style.right = '0';
        links.style.background = 'var(--bg-secondary)';
        links.style.padding = '16px';
        links.style.borderBottom = '1px solid var(--border-color)';
      }
    });
  }

  // Search
  const search = document.getElementById('globalSearch');
  if (search) {
    document.addEventListener('keydown', (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        search.focus();
      }
    });
  }
}

// ===== PAGE ROUTER =====
function initPage() {
  const path = window.location.pathname;
  if (path.includes('articles.html')) renderArticlesPage();
  else if (path.includes('article.html')) renderArticlePage();
  else if (path.includes('practice.html')) renderPracticePage();
  else if (path.includes('editor.html')) initEditor();
  else if (path.includes('dashboard.html')) renderDashboard();
  else renderHomePage();
}

// ===== HOME PAGE =====
function renderHomePage() {
  const topicsGrid = document.getElementById('topicsGrid');
  if (topicsGrid) {
    topicsGrid.innerHTML = TOPICS.map((t, i) => `
      <a href="articles.html?topic=${t.id}" class="topic-card animate-in" style="animation-delay:${i * 0.05}s">
        <div class="icon" style="background:${t.bg}; color:${t.color};">${t.icon}</div>
        <h3>${t.name}</h3>
        <p>${t.description}</p>
        <div class="meta">
          <span>📄 ${t.articles} articles</span>
        </div>
      </a>
    `).join('');
  }

  const trendingGrid = document.getElementById('trendingGrid');
  if (trendingGrid) {
    trendingGrid.innerHTML = ARTICLES.slice(0, 6).map((a, i) => `
      <a href="article.html?id=${a.id}" class="article-card animate-in" style="animation-delay:${i * 0.05}s">
        <div class="card-body">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span class="badge badge-${a.difficulty}">${a.difficulty}</span>
            ${a.isPremium ? '<span class="badge badge-premium">⭐ Premium</span>' : ''}
          </div>
          <h3><span style="color:var(--text-primary)">${a.title}</span></h3>
          <p class="excerpt">${a.excerpt}</p>
          <div class="card-footer">
            <span style="font-size:12px; color:var(--text-tertiary);">⏱️ ${a.readTime}</span>
            <div class="tags">${a.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
          </div>
        </div>
      </a>
    `).join('');
  }

  // Intersection Observer for animations
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.animate-in').forEach(el => observer.observe(el));
}

// ===== ARTICLES PAGE =====
function renderArticlesPage() {
  const grid = document.getElementById('articlesGrid');
  const sidebar = document.getElementById('categorySidebar');
  if (!grid) return;

  const params = new URLSearchParams(window.location.search);
  const topicFilter = params.get('topic');
  const diffFilter = params.get('difficulty');

  let filtered = [...ARTICLES];
  if (diffFilter) filtered = filtered.filter(a => a.difficulty === diffFilter);

  grid.innerHTML = filtered.map((a, i) => `
    <a href="article.html?id=${a.id}" class="article-card animate-in" style="animation-delay:${i * 0.04}s">
      <div class="card-body">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span class="badge badge-${a.difficulty}">${a.difficulty}</span>
          ${a.isPremium ? '<span class="badge badge-premium">⭐ Premium</span>' : ''}
        </div>
        <h3><span style="color:var(--text-primary)">${a.title}</span></h3>
        <p class="excerpt">${a.excerpt}</p>
        <div class="card-footer">
          <span style="font-size:12px; color:var(--text-tertiary);">⏱️ ${a.readTime} · ${a.date}</span>
          <div class="tags">${a.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
      </div>
    </a>
  `).join('');

  // Sidebar categories
  if (sidebar) {
    const categories = [...new Set(ARTICLES.map(a => a.category))];
    sidebar.innerHTML = `
      <div class="sidebar-section">
        <h4>Categories</h4>
        <div class="sidebar-link active" onclick="filterArticles(null)">📚 All Articles</div>
        ${categories.map(c => `<div class="sidebar-link" onclick="filterArticles('${c}')">📁 ${c}</div>`).join('')}
      </div>
      <div class="sidebar-section">
        <h4>Difficulty</h4>
        <div class="sidebar-link" onclick="filterByDifficulty('easy')"><span class="badge badge-easy">Easy</span></div>
        <div class="sidebar-link" onclick="filterByDifficulty('medium')"><span class="badge badge-medium">Medium</span></div>
        <div class="sidebar-link" onclick="filterByDifficulty('hard')"><span class="badge badge-hard">Hard</span></div>
      </div>
    `;
  }

  // Filter handlers
  const searchInput = document.getElementById('articleSearch');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      const cards = grid.querySelectorAll('.article-card');
      cards.forEach(card => {
        const title = card.querySelector('h3').textContent.toLowerCase();
        card.style.display = title.includes(q) ? '' : 'none';
      });
    });
  }
}

window.filterArticles = function(category) {
  const grid = document.getElementById('articlesGrid');
  if (!grid) return;
  let filtered = category ? ARTICLES.filter(a => a.category === category) : ARTICLES;
  grid.innerHTML = filtered.map(a => `
    <a href="article.html?id=${a.id}" class="article-card">
      <div class="card-body">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span class="badge badge-${a.difficulty}">${a.difficulty}</span>
          ${a.isPremium ? '<span class="badge badge-premium">⭐ Premium</span>' : ''}
        </div>
        <h3><span style="color:var(--text-primary)">${a.title}</span></h3>
        <p class="excerpt">${a.excerpt}</p>
        <div class="card-footer">
          <span style="font-size:12px; color:var(--text-tertiary);">⏱️ ${a.readTime}</span>
          <div class="tags">${a.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
      </div>
    </a>
  `).join('');
};

window.filterByDifficulty = function(diff) {
  const filtered = ARTICLES.filter(a => a.difficulty === diff);
  const grid = document.getElementById('articlesGrid');
  if (!grid) return;
  grid.innerHTML = filtered.map(a => `
    <a href="article.html?id=${a.id}" class="article-card">
      <div class="card-body">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span class="badge badge-${a.difficulty}">${a.difficulty}</span>
        </div>
        <h3><span style="color:var(--text-primary)">${a.title}</span></h3>
        <p class="excerpt">${a.excerpt}</p>
        <div class="card-footer">
          <span style="font-size:12px; color:var(--text-tertiary);">⏱️ ${a.readTime}</span>
          <div class="tags">${a.tags.map(t => `<span class="tag">${t}</span>`).join('')}</div>
        </div>
      </div>
    </a>
  `).join('');
};

// ===== SINGLE ARTICLE PAGE =====
function renderArticlePage() {
  const content = document.getElementById('articleContent');
  if (!content) return;
  const params = new URLSearchParams(window.location.search);
  const id = parseInt(params.get('id')) || 1;
  const article = ARTICLES.find(a => a.id === id) || ARTICLES[0];

  document.title = `${article.title} — Inspira`;
  content.innerHTML = SAMPLE_ARTICLE_CONTENT;

  // Table of contents
  const toc = document.getElementById('tocList');
  if (toc) {
    const headings = content.querySelectorAll('h2');
    toc.innerHTML = Array.from(headings).map((h, i) => {
      h.id = `section-${i}`;
      return `<a href="#section-${i}" class="sidebar-link">${h.textContent}</a>`;
    }).join('');
  }
}

// ===== PRACTICE PAGE =====
function renderPracticePage() {
  const tbody = document.getElementById('problemsBody');
  if (!tbody) return;

  let currentProblems = [...PROBLEMS];

  function renderProblems(problems) {
    tbody.innerHTML = problems.map((p, i) => `
      <tr class="animate-in" style="animation-delay:${i * 0.03}s">
        <td style="width:40px;">
          ${p.solved
            ? '<span style="color:var(--color-success); font-size:18px;">✓</span>'
            : '<span style="color:var(--text-tertiary);">○</span>'}
        </td>
        <td>
          <a href="editor.html?problem=${p.id}" style="color:var(--text-primary); font-weight:500;">${p.title}</a>
          <div style="margin-top:4px;">${p.tags.map(t => `<span class="tag">${t}</span>`).join(' ')}</div>
        </td>
        <td><span class="badge badge-${p.difficulty}">${p.difficulty}</span></td>
        <td style="color:var(--text-secondary);">${p.category}</td>
        <td style="color:var(--text-secondary);">${p.acceptance}</td>
      </tr>
    `).join('');
  }

  renderProblems(currentProblems);

  // Difficulty filter buttons
  document.querySelectorAll('[data-difficulty]').forEach(btn => {
    btn.addEventListener('click', () => {
      const diff = btn.dataset.difficulty;
      document.querySelectorAll('[data-difficulty]').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (diff === 'all') renderProblems(PROBLEMS);
      else renderProblems(PROBLEMS.filter(p => p.difficulty === diff));
    });
  });

  // Search
  const search = document.getElementById('problemSearch');
  if (search) {
    search.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase();
      const filtered = PROBLEMS.filter(p => p.title.toLowerCase().includes(q) || p.tags.some(t => t.toLowerCase().includes(q)));
      renderProblems(filtered);
    });
  }

  // Stats
  const solved = PROBLEMS.filter(p => p.solved).length;
  const el = document.getElementById('solvedCount');
  if (el) el.textContent = `${solved}/${PROBLEMS.length}`;
}

// ===== CODE EDITOR =====
function initEditor() {
  const editor = document.getElementById('codeEditor');
  const langSelect = document.getElementById('langSelect');
  const runBtn = document.getElementById('runBtn');
  const output = document.getElementById('outputArea');

  if (!editor || !langSelect) return;

  // Load initial template
  editor.value = CODE_TEMPLATES[langSelect.value] || CODE_TEMPLATES.javascript;

  langSelect.addEventListener('change', () => {
    editor.value = CODE_TEMPLATES[langSelect.value] || '';
  });

  // Tab support
  editor.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = editor.selectionStart;
      const end = editor.selectionEnd;
      editor.value = editor.value.substring(0, start) + '    ' + editor.value.substring(end);
      editor.selectionStart = editor.selectionEnd = start + 4;
    }
  });

  // Run code (JS only — client-side execution)
  if (runBtn) {
    runBtn.addEventListener('click', () => {
      output.innerHTML = '';
      const lang = langSelect.value;

      if (lang === 'javascript') {
        const logs = [];
        const origLog = console.log;
        console.log = (...args) => logs.push(args.map(a => typeof a === 'object' ? JSON.stringify(a) : String(a)).join(' '));

        try {
          // eslint-disable-next-line no-eval
          eval(editor.value);
          output.innerHTML = `<pre style="color:var(--color-success);">${logs.join('\n') || 'Program finished with no output.'}</pre>`;
        } catch (err) {
          output.innerHTML = `<pre style="color:var(--color-error);">Error: ${err.message}</pre>`;
        } finally {
          console.log = origLog;
        }
      } else {
        output.innerHTML = `<pre style="color:var(--color-warning);">⚠️ Server-side execution requires Judge0 API integration.\nCurrently, only JavaScript can run in the browser.\n\nTo enable ${lang}, connect to Judge0 API.</pre>`;
      }
    });
  }

  // Problem details
  const params = new URLSearchParams(window.location.search);
  const problemId = parseInt(params.get('problem'));
  if (problemId) {
    const problem = PROBLEMS.find(p => p.id === problemId);
    const details = document.getElementById('problemDetails');
    if (problem && details) {
      details.innerHTML = `
        <h2 style="margin-bottom:8px;">${problem.title}</h2>
        <span class="badge badge-${problem.difficulty}" style="margin-bottom:16px; display:inline-block;">${problem.difficulty}</span>
        <p style="color:var(--text-secondary); margin-bottom:16px;">Category: ${problem.category}</p>
        <div style="color:var(--text-secondary); line-height:1.8;">
          <p>Solve this problem using an efficient algorithm. Consider edge cases and optimize for both time and space complexity.</p>
          <br>
          <strong style="color:var(--text-primary);">Tags:</strong>
          <div style="margin-top:8px;">${problem.tags.map(t => `<span class="tag">${t}</span>`).join(' ')}</div>
        </div>
      `;
    }
  }
}

// ===== DASHBOARD =====
function renderDashboard() {
  const solved = PROBLEMS.filter(p => p.solved).length;
  const total = PROBLEMS.length;
  const percent = Math.round((solved / total) * 100);

  // Stats
  const statsEls = {
    totalSolved: document.getElementById('dashTotalSolved'),
    easyCount: document.getElementById('dashEasy'),
    mediumCount: document.getElementById('dashMedium'),
    hardCount: document.getElementById('dashHard'),
  };

  if (statsEls.totalSolved) statsEls.totalSolved.textContent = solved;
  if (statsEls.easyCount) statsEls.easyCount.textContent = PROBLEMS.filter(p => p.solved && p.difficulty === 'easy').length;
  if (statsEls.mediumCount) statsEls.mediumCount.textContent = PROBLEMS.filter(p => p.solved && p.difficulty === 'medium').length;
  if (statsEls.hardCount) statsEls.hardCount.textContent = PROBLEMS.filter(p => p.solved && p.difficulty === 'hard').length;

  // Progress bar
  const bar = document.getElementById('progressFill');
  if (bar) setTimeout(() => { bar.style.width = percent + '%'; }, 300);

  // Recent activity
  const activity = document.getElementById('recentActivity');
  if (activity) {
    const solvedProblems = PROBLEMS.filter(p => p.solved);
    activity.innerHTML = solvedProblems.map(p => `
      <div style="display:flex; align-items:center; gap:12px; padding:12px 0; border-bottom:1px solid var(--border-color);">
        <span style="color:var(--color-success); font-size:20px;">✓</span>
        <div>
          <div style="font-weight:500;">${p.title}</div>
          <div style="font-size:12px; color:var(--text-tertiary);">${p.category} · <span class="badge badge-${p.difficulty}">${p.difficulty}</span></div>
        </div>
      </div>
    `).join('');
  }

  // Heatmap
  renderHeatmap();
}

function renderHeatmap() {
  const container = document.getElementById('heatmapGrid');
  if (!container) return;

  const days = 365;
  let html = '';
  for (let i = 0; i < days; i++) {
    const intensity = Math.random();
    let color = 'var(--bg-tertiary)';
    if (intensity > 0.85) color = 'var(--brand-primary)';
    else if (intensity > 0.7) color = 'rgba(47,141,70,0.6)';
    else if (intensity > 0.5) color = 'rgba(47,141,70,0.3)';
    else if (intensity > 0.3) color = 'rgba(47,141,70,0.15)';
    html += `<div style="width:12px; height:12px; border-radius:2px; background:${color};" title="Day ${i + 1}"></div>`;
  }
  container.innerHTML = html;
}
