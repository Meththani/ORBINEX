const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const icon = (name, size = 18) => {
  const paths = {
    grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
    decision: '<path d="M12 3v3m0 12v3M3 12h3m12 0h3"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    graph: '<circle cx="5" cy="6" r="2.2"/><circle cx="19" cy="6" r="2.2"/><circle cx="12" cy="18" r="2.2"/><path d="m7 7.5 3.5 8m6.5-8-3.5 8M7.5 6h9"/>',
    evidence: '<path d="M8 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-3M8 3v4h4M8 3h7l4 4v4"/><path d="m9 15 2 2 5-5"/>',
    report: '<path d="M4 19V5m0 14h17"/><path d="M8 15v-4m5 4V7m5 8V9"/>',
    activity: '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-1.8L6.3 13l1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8H14l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1-.1.9Z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 5 5"/>',
    bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/>',
    moon: '<path d="M20.8 14.4A8.5 8.5 0 0 1 9.6 3.2 8.6 8.6 0 1 0 20.8 14.4Z"/>',
    chevron: '<path d="m9 18 6-6-6-6"/>',
    down: '<path d="m6 9 6 6 6-6"/>',
    arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
    dots: '<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m5 12 4 4L19 6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    link: '<path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1"/><path d="M14 11a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1"/>',
    filter: '<path d="M4 6h16M7 12h10m-7 6h4"/>',
    download: '<path d="M12 3v12m-5-5 5 5 5-5M4 21h16"/>',
    edit: '<path d="m4 16.5-.8 4.3 4.3-.8L20 7.5 16.5 4 4 16.5Z"/><path d="m14.5 6 3.5 3.5"/>',
    trash: '<path d="M4 7h16M10 11v6m4-6v6M6 7l1 14h10l1-14M9 7V4h6v3"/>',
    archive: '<path d="M4 5h16v4H4zM6 9v11h12V9m-8 4h4"/>',
    external: '<path d="M14 3h7v7m0-7-9 9"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/>',
    menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
    shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
    spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z"/><path d="m19 16 .9 2.1L22 19l-2.1.9L19 22l-.9-2.1L16 19l2.1-.9L19 16Z"/>',
    document: '<path d="M6 3h8l5 5v13H6z"/><path d="M14 3v6h5M9 14h7m-7 3h7"/>',
    jira: '<path d="M12 3 4 12l8 9 8-9-8-9Z"/><path d="m8 12 4-4 4 4-4 4-4-4Z"/>',
    git: '<circle cx="7" cy="7" r="2"/><circle cx="17" cy="17" r="2"/><path d="M7 9v6a4 4 0 0 0 4 4h4m-3-9h1a4 4 0 0 1 4 4v1"/>',
    menuDots: '<circle cx="12" cy="5" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="12" cy="19" r="1"/>',
  };
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[name] || paths.grid}</svg>`;
};

const esc = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const fmtDate = (value, style = 'short') => {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  return new Intl.DateTimeFormat('en', style === 'long' ? { month: 'short', day: 'numeric', year: 'numeric' } : { month: 'short', day: 'numeric' }).format(date);
};
const fmtNumber = (value) => value === null || value === undefined || value === '' ? '—' : new Intl.NumberFormat('en', { maximumFractionDigits: 2 }).format(Number(value));
const titleCase = (value = '') => String(value).toLowerCase().replace(/_/g, ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
const verdictClass = (verdict) => String(verdict || 'UNVERIFIED').toLowerCase().replace(/_/g, '-');
const verdictLabel = (verdict) => titleCase(verdict || 'UNVERIFIED');
const allVerdicts = ['ACHIEVED', 'NOT_ACHIEVED', 'UNVERIFIED', 'DECISION_DEBT', 'MONITORING'];

function progressFor(decision) {
  return window.OrbinexEvaluator.implementationProgress(decision);
}

function decisionVerdict(decision, evidence) {
  return window.OrbinexEvaluator.evaluateDecision(decision, evidence, new Date());
}

function badge(verdict) {
  const cls = verdictClass(verdict);
  return `<span class="verdict-badge ${cls}"><i></i>${esc(verdictLabel(verdict))}</span>`;
}

function sourceIcon(source) {
  return ({ jira: 'jira', confluence: 'document', bitbucket: 'git', monitoring: 'activity', manual: 'edit' })[source] || 'evidence';
}

function navItem(key, label, symbol, active) {
  return `<button class="nav-item ${active ? 'active' : ''}" data-nav="${key}" type="button"><span class="nav-symbol">${icon(symbol, 18)}</span><span>${label}</span>${key === 'evidence' ? '<span class="nav-count" id="nav-pending-count">0</span>' : ''}</button>`;
}

function getMetricStats(decisions, evidence) {
  const evaluations = decisions.map((decision) => ({ decision, result: decisionVerdict(decision, evidence) }));
  const count = (verdict) => evaluations.filter((item) => item.result.verdict === verdict).length;
  const total = decisions.filter((d) => d.status !== 'archived').length;
  const active = decisions.filter((d) => d.status !== 'archived');
  const totalTasks = active.reduce((sum, item) => sum + progressFor(item).total, 0);
  const doneTasks = active.reduce((sum, item) => sum + progressFor(item).done, 0);
  return {
    total,
    achieved: count('ACHIEVED'),
    notAchieved: count('NOT_ACHIEVED'),
    unverified: count('UNVERIFIED'),
    debt: count('DECISION_DEBT'),
    monitoring: count('MONITORING'),
    progress: totalTasks ? Math.round((doneTasks / totalTasks) * 100) : 0,
    evidence: evidence.filter((item) => item.evidenceType === 'outcome_measurement').length,
    accepted: evidence.filter((item) => item.evidenceType === 'outcome_measurement' && item.verificationStatus === 'accepted').length,
  };
}

function statCard(label, value, detail, symbol, accent, foot) {
  return `<article class="stat-card ${accent || ''}">
    <div class="stat-top"><span class="stat-label">${label}</span><span class="stat-icon">${icon(symbol, 18)}</span></div>
    <div class="stat-value">${value}</div>
    <div class="stat-foot"><span>${detail}</span>${foot || ''}</div>
  </article>`;
}

function chartLegend(verdict, count) {
  return `<span class="legend-item"><i class="legend-dot ${verdictClass(verdict)}"></i><span>${verdictLabel(verdict)}</span><b>${count}</b></span>`;
}

function renderOverview(state, platform) {
  const decisions = state.decisions.filter((item) => item.status !== 'archived');
  const stats = getMetricStats(decisions, state.evidence);
  const success = stats.achieved + stats.notAchieved ? Math.round((stats.achieved / (stats.achieved + stats.notAchieved)) * 100) : 0;
  const distribution = allVerdicts.map((verdict) => ({ verdict, count: decisions.filter((item) => decisionVerdict(item, state.evidence).verdict === verdict).length }));
  const rows = decisions.slice().sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)).slice(0, 6);
  const recentActivity = state.activity.slice().sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)).slice(0, 4);
  const totalDist = distribution.reduce((sum, item) => sum + item.count, 0) || 1;
  const bars = distribution.map((item) => `<div class="distribution-segment ${verdictClass(item.verdict)}" style="width:${(item.count / totalDist) * 100}%" title="${verdictLabel(item.verdict)}: ${item.count}"></div>`).join('');
  return `
    <section class="page-heading dashboard-heading">
      <div><div class="eyebrow">WORKSPACE OVERVIEW <span class="eyebrow-dot"></span> ${esc(fmtDate(new Date(), 'long'))}</div><h1>Good morning. <span>Here’s your decision pulse.</span></h1><p>Track what your teams decided, shipped, and actually changed.</p></div>
      <div class="heading-actions">${platform.mode === 'demo' ? '<span class="demo-chip"><i></i> DEMO WORKSPACE</span>' : '<span class="live-chip"><i></i> ATLASSIAN WORKSPACE</span>'}<button class="btn btn-primary" data-action="create-decision">${icon('plus', 17)} Create decision</button></div>
    </section>
    <section class="stat-grid">
      ${statCard('Total decisions', stats.total, 'Across active projects', 'decision', 'stat-blue', '<span class="trend-neutral">↗ live view</span>')}
      ${statCard('Outcomes achieved', stats.achieved, `${success}% of verified outcomes`, 'check', 'stat-green', '')}
      ${statCard('Not achieved', stats.notAchieved, 'Targets not met', 'activity', 'stat-rose', '')}
      ${statCard('Unverified', stats.unverified, 'Evidence needs review', 'evidence', 'stat-amber', '')}
      ${statCard('Decision debt', stats.debt, 'Past review deadline', 'clock', 'stat-purple', '')}
    </section>
    <section class="dashboard-grid">
      <article class="panel outcome-panel">
        <div class="panel-heading"><div><h2>Outcome performance</h2><p>How decisions are translating into results</p></div><span class="panel-period">All active decisions</span></div>
        <div class="outcome-chart-wrap">
          <div class="outcome-ring" style="--achieved:${stats.total ? (stats.achieved / stats.total) * 100 : 0}%;--not:${stats.total ? (stats.notAchieved / stats.total) * 100 : 0}%;--unverified:${stats.total ? (stats.unverified / stats.total) * 100 : 0}%"><div class="ring-inner"><strong>${success}%</strong><small>verified success</small></div></div>
          <div class="outcome-legend">${distribution.filter((item) => item.count > 0).map((item) => chartLegend(item.verdict, item.count)).join('')}</div>
        </div>
        <div class="panel-note"><span class="note-mark">i</span><span>Only accepted outcome measurements count as proof. Delivery completion alone does not increase the success rate.</span></div>
      </article>
      <article class="panel implementation-panel">
        <div class="panel-heading"><div><h2>Implementation progress</h2><p>Delivery signals connected to decisions</p></div><span class="panel-icon">${icon('git', 18)}</span></div>
        <div class="implementation-score"><strong>${stats.progress}%</strong><span>completed work items</span></div>
        <div class="horizontal-progress"><span style="width:${stats.progress}%"></span></div>
        <div class="implementation-meta"><span>${decisions.reduce((sum, d) => sum + progressFor(d).done, 0)} completed</span><span>${decisions.reduce((sum, d) => sum + progressFor(d).outstanding, 0)} remaining</span></div>
        <div class="project-progress-list">${decisions.slice(0, 3).map((d) => { const p = progressFor(d); return `<div class="project-progress-row"><span class="project-progress-name">${esc(d.project)}</span><span class="project-progress-track"><i style="width:${p.percent}%"></i></span><b>${p.percent}%</b></div>`; }).join('')}</div>
      </article>
      <article class="panel decisions-panel">
        <div class="panel-heading"><div><h2>Recent decisions</h2><p>Recently updated across your workspace</p></div><button class="text-button" data-nav="decisions">View all ${icon('chevron', 14)}</button></div>
        <div class="table-wrap"><table class="data-table"><thead><tr><th>DECISION</th><th>PROJECT</th><th>OWNER</th><th>IMPLEMENTATION</th><th>OUTCOME</th><th></th></tr></thead><tbody>
          ${rows.length ? rows.map((decision) => {
            const progress = progressFor(decision); const result = decisionVerdict(decision, state.evidence);
            return `<tr data-open-decision="${esc(decision.id)}"><td><div class="decision-cell"><span class="decision-mini-icon">${icon('decision', 15)}</span><span><strong>${esc(decision.title)}</strong><small>Updated ${fmtDate(decision.updatedAt)}</small></span></div></td><td><span class="table-muted">${esc(decision.project)}</span></td><td><span class="owner-cell"><i>${esc((decision.owner || '—').split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase() || '—')}</i>${esc(decision.owner || 'Unassigned')}</span></td><td><div class="table-progress"><span><i style="width:${progress.percent}%"></i></span><b>${progress.percent}%</b></div></td><td>${badge(result.verdict)}</td><td>${icon('chevron', 16)}</td></tr>`;
          }).join('') : '<tr><td colspan="6" class="empty-cell">No decisions yet. Create the first one to get started.</td></tr>'}
        </tbody></table></div>
      </article>
      <article class="panel activity-panel">
        <div class="panel-heading"><div><h2>Workspace activity</h2><p>Latest updates from your decision trail</p></div><button class="text-button" data-nav="activity">View activity ${icon('chevron', 14)}</button></div>
        <div class="activity-feed compact-feed">${recentActivity.length ? recentActivity.map((item) => `<div class="activity-item"><span class="activity-rail-icon">${icon(item.action.toLowerCase().includes('evidence') ? 'evidence' : 'activity', 15)}</span><div><strong>${esc(item.action)}</strong><p>${esc(item.details)}</p><small>${esc(item.actor)} · ${fmtDate(item.timestamp)}</small></div></div>`).join('') : '<div class="empty-inline">Nothing has happened yet.</div>'}</div>
      </article>
    </section>
    <section class="bottom-callout"><div class="callout-symbol">${icon('spark', 20)}</div><div><strong>Make every decision accountable.</strong><p>Capture the outcome you expect before work begins, then return with evidence.</p></div><button class="btn btn-dark" data-action="create-decision">Record a decision ${icon('arrow', 15)}</button></section>
  `;
}

function renderDecisionList(state) {
  const query = (state.search || '').trim().toLowerCase();
  let decisions = [...state.decisions];
  if (state.decisionFilters.showArchived !== 'all') decisions = decisions.filter((item) => state.decisionFilters.showArchived === 'archived' ? item.status === 'archived' : item.status !== 'archived');
  if (state.decisionFilters.verdict !== 'all') decisions = decisions.filter((item) => decisionVerdict(item, state.evidence).verdict === state.decisionFilters.verdict);
  if (state.decisionFilters.project !== 'all') decisions = decisions.filter((item) => item.project === state.decisionFilters.project);
  if (query) decisions = decisions.filter((item) => [item.title, item.description, item.project, item.owner, item.expectedOutcome].join(' ').toLowerCase().includes(query));
  const sort = state.decisionFilters.sort;
  decisions.sort((a, b) => sort === 'oldest' ? new Date(a.createdAt) - new Date(b.createdAt) : sort === 'title' ? a.title.localeCompare(b.title) : sort === 'deadline' ? new Date(a.reviewDeadline || 0) - new Date(b.reviewDeadline || 0) : new Date(b.updatedAt) - new Date(a.updatedAt));
  const projects = [...new Set(state.decisions.map((item) => item.project).filter(Boolean))].sort();
  return `
    <section class="page-heading"><div><div class="eyebrow">DECISION REGISTER</div><h1>Decisions</h1><p>One place to track the choices shaping your work and their outcomes.</p></div><button class="btn btn-primary" data-action="create-decision">${icon('plus', 17)} New decision</button></section>
    <section class="panel register-panel">
      <div class="register-toolbar"><div class="register-count"><strong>${decisions.length}</strong> decisions <span>·</span> ${state.decisions.filter((d) => d.status !== 'archived').length} active</div><div class="toolbar-controls"><div class="field-search">${icon('search', 16)}<input id="decision-search" placeholder="Search decisions..." value="${esc(state.search)}" /></div><select class="select-control" id="filter-verdict"><option value="all">All outcomes</option>${allVerdicts.map((v) => `<option value="${v}" ${state.decisionFilters.verdict === v ? 'selected' : ''}>${verdictLabel(v)}</option>`).join('')}</select><select class="select-control" id="filter-project"><option value="all">All projects</option>${projects.map((p) => `<option value="${esc(p)}" ${state.decisionFilters.project === p ? 'selected' : ''}>${esc(p)}</option>`).join('')}</select><select class="select-control" id="filter-sort"><option value="recent" ${sort === 'recent' ? 'selected' : ''}>Recently updated</option><option value="deadline" ${sort === 'deadline' ? 'selected' : ''}>Review deadline</option><option value="oldest" ${sort === 'oldest' ? 'selected' : ''}>Oldest first</option><option value="title" ${sort === 'title' ? 'selected' : ''}>Title A–Z</option></select><select class="select-control compact-select" id="filter-archived"><option value="active" ${state.decisionFilters.showArchived === 'active' ? 'selected' : ''}>Active</option><option value="all" ${state.decisionFilters.showArchived === 'all' ? 'selected' : ''}>All records</option><option value="archived" ${state.decisionFilters.showArchived === 'archived' ? 'selected' : ''}>Archived</option></select></div></div>
      <div class="table-wrap"><table class="data-table register-table"><thead><tr><th>DECISION / EXPECTED OUTCOME</th><th>PROJECT</th><th>OWNER</th><th>DELIVERY</th><th>REVIEW BY</th><th>VERDICT</th><th></th></tr></thead><tbody>
      ${decisions.length ? decisions.map((decision) => { const result = decisionVerdict(decision, state.evidence); const p = progressFor(decision); return `<tr data-open-decision="${esc(decision.id)}"><td><div class="decision-cell"><span class="decision-mini-icon">${icon('decision', 15)}</span><span><strong>${esc(decision.title)}</strong><small>${esc(decision.expectedOutcome)}</small></span></div></td><td>${esc(decision.project)}</td><td>${esc(decision.owner || 'Unassigned')}</td><td><div class="table-progress"><span><i style="width:${p.percent}%"></i></span><b>${p.percent}%</b></div></td><td>${fmtDate(decision.reviewDeadline, 'long')}</td><td>${badge(result.verdict)}</td><td>${icon('chevron', 16)}</td></tr>`; }).join('') : `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">${icon('search', 22)}</div><strong>No decisions match these filters</strong><p>Try a different search or clear the filters.</p><button class="btn btn-secondary btn-sm" data-action="clear-filters">Clear filters</button></div></td></tr>`}
      </tbody></table></div>
      <div class="table-footer"><span>Showing ${decisions.length ? 1 : 0}–${decisions.length} of ${decisions.length} records</span><span class="table-footer-note">Last refreshed just now</span></div>
    </section>
  `;
}

function renderEvidenceRows(decision, state) {
  const items = state.evidence.filter((e) => e.decisionId === decision.id).sort((a, b) => new Date(b.measuredAt || b.createdAt) - new Date(a.measuredAt || a.createdAt));
  if (!items.length) return '<div class="empty-inline">No evidence has been submitted for this decision yet.</div>';
  return `<div class="evidence-list">${items.map((item) => `<div class="evidence-row"><span class="evidence-source-icon">${icon(sourceIcon(item.sourceType), 16)}</span><div class="evidence-row-main"><strong>${esc(item.description)}</strong><small>${esc(titleCase(item.sourceType))} · ${fmtDate(item.measuredAt || item.createdAt, 'long')} · ${esc(item.submittedBy || 'Unknown')}</small>${item.sourceReference ? (/^https:\/\//i.test(item.sourceReference) ? `<a class="source-link" href="${esc(item.sourceReference)}" target="_blank" rel="noreferrer">${esc(item.sourceReference)} ${icon('external', 11)}</a>` : `<span class="source-link source-link-text">${esc(item.sourceReference)}</span>`) : ''}</div><div class="evidence-row-end"><span class="evidence-status ${esc(item.verificationStatus)}">${titleCase(item.verificationStatus)}</span>${item.verificationStatus === 'pending' ? `<button class="icon-button" title="Accept evidence" aria-label="Accept evidence" data-review-evidence="${esc(item.id)}" data-status="accepted">${icon('check', 15)}</button><button class="icon-button" title="Reject evidence" aria-label="Reject evidence" data-review-evidence="${esc(item.id)}" data-status="rejected">${icon('close', 15)}</button>` : ''}</div></div>`).join('')}</div>`;
}

function renderDecisionDetail(state, id, platform) {
  const decision = state.decisions.find((item) => item.id === id);
  if (!decision) return `<div class="empty-state"><strong>Decision not found</strong><button class="btn btn-secondary" data-nav="decisions">Back to decisions</button></div>`;
  const result = decisionVerdict(decision, state.evidence);
  const progress = progressFor(decision);
  const references = [
    ...(decision.linkedJiraIssues || []).map((item) => ({ ...item, type: 'Jira issue', icon: 'jira' })),
    ...(decision.linkedConfluencePages || []).map((item) => ({ ...item, type: 'Confluence page', icon: 'document' })),
    ...(decision.linkedPullRequests || []).map((item) => ({ ...item, type: 'Pull request', icon: 'git' })),
  ];
  return `
    <div class="detail-back-row"><button class="back-link" data-nav="decisions">${icon('chevron', 15)} All decisions</button><span class="detail-breadcrumb">/ ${esc(decision.project)}</span><div class="detail-actions"><button class="btn btn-secondary btn-sm" data-action="edit-decision" data-id="${esc(id)}">${icon('edit', 14)} Edit</button><button class="btn btn-secondary btn-sm" data-action="add-evidence" data-id="${esc(id)}">${icon('plus', 14)} Add evidence</button><button class="icon-button" data-action="decision-menu" data-id="${esc(id)}" title="More actions">${icon('dots', 18)}</button></div></div>
    <section class="detail-heading"><div class="detail-title-wrap"><div class="eyebrow">DECISION RECORD <span class="eyebrow-dot"></span> CREATED ${fmtDate(decision.createdAt, 'long').toUpperCase()}</div><h1>${esc(decision.title)}</h1><p>${esc(decision.description)}</p><div class="detail-meta"><span>${icon('grid', 14)} ${esc(decision.project)}</span><span>${icon('activity', 14)} ${esc(decision.owner || 'Unassigned')}</span><span>${icon('clock', 14)} Review ${fmtDate(decision.reviewDeadline, 'long')}</span></div></div><div class="detail-verdict">${badge(result.verdict)}<span>Current outcome verdict</span></div></section>
    <section class="detail-metric-grid">
      <article class="metric-card"><span class="metric-label">BASELINE</span><strong>${decision.metricType === 'boolean' ? '—' : `${fmtNumber(decision.baselineValue)} ${esc(decision.unit)}`}</strong><small>Starting measurement</small></article>
      <article class="metric-card target-card"><span class="metric-label">EXPECTED TARGET</span><strong>${decision.metricType === 'boolean' ? (decision.targetValue ? 'True' : 'False') : `${esc(decision.comparator === 'lt' ? '<' : decision.comparator === 'lte' ? '≤' : decision.comparator === 'gt' ? '>' : decision.comparator === 'gte' ? '≥' : decision.comparator === 'neq' ? '≠' : '=')} ${fmtNumber(decision.targetValue)} ${esc(decision.unit)}`}</strong><small>${esc(decision.expectedOutcome)}</small></article>
      <article class="metric-card actual-card"><span class="metric-label">LATEST OBSERVED</span><strong>${result.actualValue === null ? '—' : decision.metricType === 'boolean' ? (result.actualValue ? 'True' : 'False') : `${fmtNumber(result.actualValue)} ${esc(decision.unit)}`}</strong><small>${result.measuredAt ? `Measured ${fmtDate(result.measuredAt, 'long')}` : 'No accepted measurement yet'}</small></article>
      <article class="metric-card evidence-card"><span class="metric-label">EVIDENCE COMPLETENESS</span><strong>${result.evidenceCompleteness}%</strong><div class="tiny-progress"><i style="width:${result.evidenceCompleteness}%"></i></div><small>${result.evidenceCount} accepted outcome measurement${result.evidenceCount === 1 ? '' : 's'}</small></article>
    </section>
    <section class="detail-content-grid">
      <div class="detail-main-column">
        <article class="panel verdict-explanation"><div class="panel-heading"><div><h2>Outcome assessment</h2><p>Deterministic evaluation from accepted evidence</p></div><button class="btn btn-secondary btn-sm" data-action="evaluate-decision" data-id="${esc(id)}">${icon('activity', 14)} Re-evaluate</button></div><div class="assessment-body"><div class="assessment-mark ${verdictClass(result.verdict)}">${icon(result.verdict === 'ACHIEVED' ? 'check' : result.verdict === 'NOT_ACHIEVED' ? 'activity' : result.verdict === 'DECISION_DEBT' ? 'clock' : 'evidence', 22)}</div><div><strong>${esc(verdictLabel(result.verdict))}</strong><p>${esc(result.explanation)}</p><div class="assessment-foot"><span>${icon('shield', 13)} Evidence-led assessment</span><span>${result.evaluatedAt ? `Evaluated ${fmtDate(result.evaluatedAt, 'long')}` : 'Awaiting evaluation'}</span></div></div></div></article>
        <article class="panel detail-evidence-panel"><div class="panel-heading"><div><h2>Evidence trail</h2><p>Measurements and supporting references for this outcome</p></div><button class="text-button" data-action="add-evidence" data-id="${esc(id)}">Add evidence ${icon('plus', 14)}</button></div>${renderEvidenceRows(decision, state)}</article>
        <article class="panel detail-work-panel"><div class="panel-heading"><div><h2>Connected work</h2><p>Delivery progress is separate from outcome proof</p></div><div class="work-heading-actions">${platform.mode === 'forge' && (decision.linkedJiraIssues || []).length ? `<button class="text-button" data-action="sync-jira" data-id="${esc(id)}">${icon('refresh', 13)} Refresh Jira</button>` : ''}<span class="work-progress-label">${progress.done}/${progress.total} complete</span></div></div><div class="work-progress-track"><span style="width:${progress.percent}%"></span></div><div class="work-status-row"><span>${progress.done} completed</span><span>${progress.inProgress} in progress</span><span>${progress.outstanding} outstanding</span></div><div class="linked-reference-list">${references.length ? references.map((ref) => `${ref.url ? `<a class="linked-ref" href="${esc(ref.url)}" target="_blank" rel="noreferrer">` : '<div class="linked-ref" role="group">'}<span class="linked-ref-icon">${icon(ref.icon, 16)}</span><span><strong>${esc(ref.key || ref.id || ref.title)}</strong><small>${esc(ref.title)} · ${esc(ref.type)}</small></span><span class="linked-ref-status">${esc(ref.status || 'Linked')}</span>${ref.url ? icon('external', 13) : ''}${ref.url ? '</a>' : '</div>'}`).join('') : '<div class="empty-inline">No Jira, Confluence, or pull request references are connected. Edit this decision to add links.</div>'}</div></article>
      </div>
      <aside class="detail-side-column">
        <article class="panel detail-info-panel"><div class="panel-heading"><h2>Decision context</h2></div><div class="info-field"><small>BUSINESS PROBLEM</small><p>${esc(decision.businessProblem || 'Not provided.')}</p></div><div class="info-field"><small>EXPECTED OUTCOME</small><p>${esc(decision.expectedOutcome || 'Not provided.')}</p></div><div class="info-pair"><div><small>DECISION DATE</small><strong>${fmtDate(decision.decisionDate, 'long')}</strong></div><div><small>MEASUREMENT ENDS</small><strong>${fmtDate(decision.measurementDeadline, 'long')}</strong></div></div><div class="info-pair"><div><small>OWNER</small><strong>${esc(decision.owner || 'Unassigned')}</strong></div><div><small>STATUS</small><strong>${titleCase(decision.status || 'active')}</strong></div></div></article>
        <article class="panel decision-timeline-panel"><div class="panel-heading"><h2>Review timeline</h2></div><div class="timeline-list"><div class="timeline-entry complete"><i></i><div><strong>Decision recorded</strong><small>${fmtDate(decision.decisionDate, 'long')}</small></div></div><div class="timeline-entry ${new Date(decision.measurementStart) <= new Date() ? 'complete' : ''}"><i></i><div><strong>Measurement started</strong><small>${fmtDate(decision.measurementStart, 'long')}</small></div></div><div class="timeline-entry ${new Date(decision.measurementDeadline) <= new Date() ? 'complete' : ''}"><i></i><div><strong>Measurement closes</strong><small>${fmtDate(decision.measurementDeadline, 'long')}</small></div></div><div class="timeline-entry ${new Date(decision.reviewDeadline) <= new Date() ? 'complete' : ''}"><i></i><div><strong>Outcome review deadline</strong><small>${fmtDate(decision.reviewDeadline, 'long')}</small></div></div></div></article>
      </aside>
    </section>
  `;
}

function renderGraph(state, platform) {
  const active = state.decisions.filter((item) => item.status !== 'archived');
  const selected = active.find((item) => item.id === state.graphDecisionId) || active[0];
  if (!selected) return `<div class="empty-state"><strong>No decision relationships yet</strong><p>Create a decision and link work to explore its graph.</p><button class="btn btn-primary" data-action="create-decision">${icon('plus', 15)} Create decision</button></div>`;
  const result = decisionVerdict(selected, state.evidence);
  const issues = selected.linkedJiraIssues || [];
  const docs = selected.linkedConfluencePages || [];
  const prs = selected.linkedPullRequests || [];
  const evidence = state.evidence.filter((e) => e.decisionId === selected.id);
  const twg = state.teamworkGraphResults?.[selected.id] || null;
  const twgLoading = state.twgLoadingDecisionId === selected.id;
  const positions = {
    issues: issues.slice(0, 3).map((item, index) => ({ item, x: 70, y: 74 + index * 128, type: 'Jira issue', icon: 'jira', width: 205 })),
    docs: docs.slice(0, 2).map((item, index) => ({ item, x: 695, y: 105 + index * 150, type: 'Confluence page', icon: 'document', width: 220 })),
    prs: prs.slice(0, 2).map((item, index) => ({ item, x: 695, y: 335 + index * 105, type: 'Pull request', icon: 'git', width: 220 })),
    evidence: evidence.slice(0, 2).map((item, index) => ({ item, x: 310 + index * 205, y: 415, type: 'Evidence', icon: 'evidence', width: 180 })),
  };
  const nodes = [...positions.issues, ...positions.docs, ...positions.prs, ...positions.evidence];
  const lines = nodes.map((node) => {
    const x2 = node.x < 400 ? node.x + node.width : node.x;
    const y2 = node.y + 32;
    const x1 = node.x < 400 ? 390 : 560;
    const y1 = node.type === 'Evidence' ? 335 : 225;
    return `<path class="graph-edge" d="M ${x1} ${y1} C ${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}"/>`;
  }).join('');
  const nodeMarkup = nodes.map((node, index) => {
    const label = node.item.key || node.item.id || node.item.title || node.item.sourceReference || node.type;
    const sub = node.item.title || node.item.description || node.item.sourceReference || node.type;
    const status = node.item.status || node.item.verificationStatus || 'Linked';
    const href = node.item.url || '';
    return `<g class="graph-node graph-node-${node.icon}" data-graph-node="${esc(href)}" data-graph-kind="${node.type}"><rect x="${node.x}" y="${node.y}" width="${node.width}" height="66" rx="12"/><circle cx="${node.x + 23}" cy="${node.y + 23}" r="12"/><text x="${node.x + 23}" y="${node.y + 27}" class="graph-node-symbol">${node.icon === 'jira' ? 'J' : node.icon === 'git' ? '↗' : node.icon === 'document' ? 'D' : 'E'}</text><text x="${node.x + 44}" y="${node.y + 22}" class="graph-node-title">${esc(label.slice(0, 21))}</text><text x="${node.x + 44}" y="${node.y + 43}" class="graph-node-sub">${esc(sub.slice(0, 26))}</text><text x="${node.x + node.width - 12}" y="${node.y + 59}" text-anchor="end" class="graph-node-status">${esc(titleCase(status).slice(0, 16))}</text></g>`;
  }).join('');
  return `
    <section class="page-heading"><div><div class="eyebrow">RELATIONSHIP EXPLORER</div><h1>Decision graph</h1><p>Explore how a decision connects to implementation work, documentation, and measured outcomes.</p></div><div class="heading-actions">${platform.mode === 'demo' ? '<span class="demo-chip"><i></i> DEMO RELATIONSHIPS</span>' : '<span class="live-chip"><i></i> LIVE + EXPLICIT LINKS</span>'}</div></section>
    <section class="panel graph-panel"><div class="graph-toolbar"><div><strong>Explore a decision</strong><small>Choose a record, then query Teamwork Graph for indexed Jira relationships.</small></div><div class="graph-toolbar-actions"><select id="graph-decision-select" class="select-control">${active.map((item) => `<option value="${esc(item.id)}" ${item.id === selected.id ? 'selected' : ''}>${esc(item.title)}</option>`).join('')}</select>${platform.mode === 'forge' ? `<button class="btn btn-primary btn-sm" data-action="discover-twg" data-id="${esc(selected.id)}" ${!issues.length || twgLoading ? 'disabled' : ''}>${icon('graph', 14)} ${twgLoading ? 'Discovering…' : 'Discover with TWG'}</button>` : ''}</div></div>
      <div class="graph-canvas"><div class="graph-grid-bg"></div><svg viewBox="0 0 980 520" role="img" aria-label="Decision relationship graph">${lines}<g class="graph-decision-node"><rect x="350" y="172" width="280" height="160" rx="18"/><rect x="370" y="190" width="35" height="35" rx="10" class="graph-decision-icon"/><path d="M388 197v21m-10-10h20" class="graph-decision-cross"/><text x="421" y="205" class="graph-center-kicker">DECISION</text><text x="370" y="250" class="graph-center-title">${esc(selected.title.slice(0, 36))}</text><text x="370" y="272" class="graph-center-sub">${esc(selected.project)}</text><foreignObject x="370" y="288" width="240" height="30"><div xmlns="http://www.w3.org/1999/xhtml" class="graph-center-verdict">${badge(result.verdict)}</div></foreignObject></g>${nodeMarkup}</svg><div class="graph-legend"><span><i class="graph-legend-dot decision-dot"></i>Decision</span><span><i class="graph-legend-dot jira-dot"></i>Jira</span><span><i class="graph-legend-dot confluence-dot"></i>Confluence</span><span><i class="graph-legend-dot bitbucket-dot"></i>Bitbucket</span><span><i class="graph-legend-dot evidence-dot"></i>Evidence</span></div></div>
      <div class="graph-summary-row"><div><strong>${nodes.length} explicit references</strong><span>saved on this decision</span></div><div><strong>${issues.length} Jira</strong><span>issues</span></div><div><strong>${docs.length} Confluence</strong><span>pages</span></div><div><strong>${prs.length} PR references</strong><span>manual links</span></div><div><strong>${evidence.length} evidence</strong><span>records</span></div></div>
      ${twg ? `<section class="twg-results-panel"><div class="twg-results-heading"><div><h3>Teamwork Graph discovery</h3><p>Retrieved ${esc(fmtDate(twg.checkedAt, 'long'))} · ${esc(twg.api || 'Atlassian Teamwork Graph')}</p></div><span class="twg-result-count">${(twg.relationships || []).length} relationships · ${(twg.pullRequests || []).length} pull requests</span></div>
        ${(twg.relationships || []).length ? `<div class="twg-results-list">${twg.relationships.map((item) => `${item.target.url ? `<a class="twg-result-item" href="${esc(item.target.url)}" target="_blank" rel="noreferrer">` : '<div class="twg-result-item" role="group">'}<span class="twg-kind">${esc(item.label || titleCase(item.kind))}</span><span class="twg-result-main"><strong>${esc(item.target.key || item.target.id || 'Jira work item')}</strong><small>${esc(item.target.title || 'Related Jira work item')} · from ${esc(item.sourceKey)}</small></span><span class="twg-result-status">${esc(item.target.status || 'Unknown')}</span>${item.target.url ? icon('external', 13) : ''}${item.target.url ? '</a>' : '</div>'}`).join('')}</div>` : '<div class="empty-inline">No Jira hierarchy relationships were returned for the linked issues.</div>'}
        ${(twg.pullRequests || []).length ? `<div class="twg-subheading">Development artifacts</div><div class="twg-results-list">${twg.pullRequests.map((item) => `${item.url ? `<a class="twg-result-item" href="${esc(item.url)}" target="_blank" rel="noreferrer">` : '<div class="twg-result-item" role="group">'}<span class="twg-kind">Pull request</span><span class="twg-result-main"><strong>${esc(item.displayId || item.title)}</strong><small>${esc(item.title)} · ${esc(item.provider)} · linked from ${esc(item.sourceKey)}</small></span><span class="twg-result-status">${esc(titleCase(item.status))}</span>${item.url ? icon('external', 13) : ''}${item.url ? '</a>' : '</div>'}`).join('')}</div>` : ''}
        ${(twg.repositories || []).length ? `<div class="twg-repository-row"><strong>Repositories</strong><span>${twg.repositories.map((item) => esc(item.name)).join(' · ')}</span></div>` : ''}
        ${(twg.warnings || []).length ? `<div class="graph-footnote"><span class="note-mark">i</span><span>${twg.warnings.map(esc).join(' ')}</span></div>` : ''}
      </section>` : `<div class="graph-footnote"><span class="note-mark">i</span><span>${platform.mode === 'forge' ? (issues.length ? 'The graph above contains saved references. Select “Discover with TWG” to query live, permission-filtered Jira relationships and development artifacts.' : 'Add at least one Jira issue to this decision to enable Teamwork Graph discovery.') : 'Demo mode uses clearly labelled sample references. Live Teamwork Graph requests are available only inside an installed Forge app.'}</span></div>`}
    </section>
  `;
}

function renderEvidenceCenter(state) {
  const query = (state.evidenceSearch || '').toLowerCase().trim();
  const filter = state.evidenceFilter || 'all';
  const items = state.evidence.filter((item) => {
    const decision = state.decisions.find((d) => d.id === item.decisionId);
    const searchMatch = !query || [item.description, item.sourceReference, item.submittedBy, decision?.title].join(' ').toLowerCase().includes(query);
    const filterMatch = filter === 'all' || item.verificationStatus === filter || item.sourceType === filter;
    return searchMatch && filterMatch;
  }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  const pending = state.evidence.filter((e) => e.verificationStatus === 'pending').length;
  return `
    <section class="page-heading"><div><div class="eyebrow">EVIDENCE MANAGEMENT</div><h1>Evidence center</h1><p>Review the measurements and references behind every outcome verdict.</p></div><button class="btn btn-primary" data-action="add-evidence">${icon('plus', 16)} Submit evidence</button></section>
    <section class="evidence-kpi-row"><div class="evidence-kpi"><span class="evidence-kpi-icon">${icon('evidence', 17)}</span><div><strong>${state.evidence.length}</strong><small>Total evidence items</small></div></div><div class="evidence-kpi"><span class="evidence-kpi-icon pending-icon">${icon('clock', 17)}</span><div><strong>${pending}</strong><small>Awaiting review</small></div></div><div class="evidence-kpi"><span class="evidence-kpi-icon accepted-icon">${icon('check', 17)}</span><div><strong>${state.evidence.filter((e) => e.verificationStatus === 'accepted').length}</strong><small>Accepted records</small></div></div><div class="evidence-kpi"><span class="evidence-kpi-icon rejected-icon">${icon('close', 17)}</span><div><strong>${state.evidence.filter((e) => e.verificationStatus === 'rejected').length}</strong><small>Rejected records</small></div></div></section>
    <section class="panel register-panel"><div class="register-toolbar"><div class="register-count"><strong>Evidence records</strong><span>·</span> ${items.length} shown</div><div class="toolbar-controls"><div class="field-search">${icon('search', 16)}<input id="evidence-search" placeholder="Search evidence..." value="${esc(state.evidenceSearch || '')}" /></div><select class="select-control" id="evidence-filter"><option value="all">All evidence</option><option value="pending" ${filter === 'pending' ? 'selected' : ''}>Pending review</option><option value="accepted" ${filter === 'accepted' ? 'selected' : ''}>Accepted</option><option value="rejected" ${filter === 'rejected' ? 'selected' : ''}>Rejected</option><option value="monitoring" ${filter === 'monitoring' ? 'selected' : ''}>Monitoring source</option><option value="manual" ${filter === 'manual' ? 'selected' : ''}>Manual source</option></select></div></div>
    <div class="table-wrap"><table class="data-table evidence-table"><thead><tr><th>EVIDENCE</th><th>DECISION</th><th>TYPE / SOURCE</th><th>OBSERVED VALUE</th><th>MEASURED</th><th>REVIEW</th><th></th></tr></thead><tbody>${items.length ? items.map((item) => { const decision = state.decisions.find((d) => d.id === item.decisionId); return `<tr><td><div class="evidence-table-title"><strong>${esc(item.description)}</strong><small>${esc(item.submittedBy || 'Unknown')} · ${fmtDate(item.createdAt)}</small></div></td><td>${decision ? `<button class="inline-link" data-open-decision="${esc(decision.id)}">${esc(decision.title)}</button>` : '<span class="table-muted">Decision removed</span>'}</td><td><span class="source-type">${icon(sourceIcon(item.sourceType), 14)} ${esc(titleCase(item.sourceType))}</span><small class="cell-subtext">${esc(titleCase(item.evidenceType || 'outcome measurement'))}</small></td><td><strong>${item.observedValue === null || item.observedValue === undefined ? '—' : `${esc(fmtNumber(item.observedValue))} ${esc(item.unit || '')}`}</strong></td><td>${fmtDate(item.measuredAt, 'long')}</td><td><span class="evidence-status ${esc(item.verificationStatus)}">${titleCase(item.verificationStatus)}</span></td><td>${item.verificationStatus === 'pending' ? `<div class="review-actions"><button class="review-accept" title="Accept evidence" data-review-evidence="${esc(item.id)}" data-status="accepted">${icon('check', 14)}</button><button class="review-reject" title="Reject evidence" data-review-evidence="${esc(item.id)}" data-status="rejected">${icon('close', 14)}</button></div>` : '<span class="table-muted">—</span>'}</td></tr>`; }).join('') : '<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">'+icon('evidence', 22)+'</div><strong>No evidence found</strong><p>Submit a measurement or change the current filters.</p></div></td></tr>'}</tbody></table></div>
    <div class="evidence-disclaimer"><span class="note-mark">i</span><span>Manual evidence is user-supplied. Accepting it records a review decision; it does not independently validate the underlying data. Jira and Bitbucket signals describe implementation only.</span></div></section>
  `;
}

function renderReports(state) {
  const decisions = state.decisions.filter((d) => d.status !== 'archived');
  const stats = getMetricStats(decisions, state.evidence);
  const verified = stats.achieved + stats.notAchieved;
  const coverage = stats.total ? Math.round((stats.accepted / Math.max(1, stats.total)) * 100) : 0;
  const avgDays = (() => {
    const measured = decisions.map((d) => decisionVerdict(d, state.evidence)).filter((r) => r.measuredAt && r.evaluatedAt);
    if (!measured.length) return '—';
    const dayValues = measured.map((r) => Math.max(0, (new Date(r.evaluatedAt) - new Date(r.measuredAt)) / 86400000));
    return `${(dayValues.reduce((a, b) => a + b, 0) / dayValues.length).toFixed(1)}d`;
  })();
  const projectGroups = Object.groupBy ? Object.groupBy(decisions, (d) => d.project || 'Unassigned') : decisions.reduce((acc, d) => { (acc[d.project || 'Unassigned'] ||= []).push(d); return acc; }, {});
  return `
    <section class="page-heading"><div><div class="eyebrow">OUTCOME INTELLIGENCE</div><h1>Outcome reports</h1><p>Understand decision effectiveness, evidence coverage, and areas of organizational risk.</p></div><button class="btn btn-secondary" data-action="export-csv">${icon('download', 16)} Export CSV</button></section>
    <section class="report-summary-grid">${statCard('Verified success rate', verified ? `${Math.round((stats.achieved / verified) * 100)}%` : '—', `${stats.achieved} achieved of ${verified} verified`, 'check', 'stat-green', '')}${statCard('Evidence coverage', `${coverage}%`, `${stats.accepted} accepted measurements`, 'evidence', 'stat-blue', '')}${statCard('Awaiting verification', stats.unverified + stats.monitoring, 'Open measurement / review', 'clock', 'stat-amber', '')}${statCard('Decision debt', stats.debt, 'Overdue incomplete records', 'activity', 'stat-purple', '')}</section>
    <section class="reports-layout"><article class="panel report-chart-panel"><div class="panel-heading"><div><h2>Verdict distribution</h2><p>Active decisions grouped by their current verdict</p></div><span class="panel-period">${stats.total} records</span></div><div class="report-bars">${allVerdicts.map((v) => { const count = decisions.filter((d) => decisionVerdict(d, state.evidence).verdict === v).length; const pct = stats.total ? count / stats.total * 100 : 0; return `<div class="report-bar-row"><span>${verdictLabel(v)}</span><div class="report-bar-track"><i class="${verdictClass(v)}" style="width:${pct}%"></i></div><b>${count}</b></div>`; }).join('')}</div><div class="report-footnote">Average time from latest accepted measurement to current evaluation: <strong>${avgDays}</strong>. This is descriptive, not a causal metric.</div></article>
      <article class="panel project-report-panel"><div class="panel-heading"><div><h2>Project performance</h2><p>Decision-level outcomes by project</p></div></div><div class="project-report-list">${Object.entries(projectGroups).map(([project, group]) => { const achieved = group.filter((d) => decisionVerdict(d, state.evidence).verdict === 'ACHIEVED').length; const n = group.length; return `<div class="project-report-row"><div><strong>${esc(project)}</strong><small>${n} decision${n === 1 ? '' : 's'}</small></div><div class="project-report-meter"><span style="width:${n ? achieved / n * 100 : 0}%"></span></div><b>${n ? Math.round(achieved / n * 100) : 0}%</b></div>`; }).join('') || '<div class="empty-inline">No project records yet.</div>'}</div></article>
    </section>
    <section class="panel register-panel"><div class="panel-heading report-table-heading"><div><h2>Decision outcome register</h2><p>Current deterministic assessments for all active decisions</p></div></div><div class="table-wrap"><table class="data-table"><thead><tr><th>DECISION</th><th>PROJECT</th><th>TARGET</th><th>ACTUAL</th><th>VERDICT</th><th>REVIEW BY</th></tr></thead><tbody>${decisions.map((d) => { const r = decisionVerdict(d, state.evidence); return `<tr data-open-decision="${esc(d.id)}"><td><strong>${esc(d.title)}</strong></td><td>${esc(d.project)}</td><td>${esc(window.OrbinexEvaluator.formatTarget(d))}</td><td>${r.actualValue === null ? '—' : `${fmtNumber(r.actualValue)} ${esc(d.unit)}`}</td><td>${badge(r.verdict)}</td><td>${fmtDate(d.reviewDeadline, 'long')}</td></tr>`; }).join('')}</tbody></table></div></section>
  `;
}

function renderActivity(state) {
  const items = state.activity.slice().sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  return `
    <section class="page-heading"><div><div class="eyebrow">AUDIT TRAIL</div><h1>Activity</h1><p>A chronological record of decisions, evidence reviews, and outcome evaluations.</p></div><span class="activity-count-pill">${items.length} events</span></section>
    <section class="panel activity-page-panel"><div class="activity-feed">${items.length ? items.map((item) => { const d = state.decisions.find((x) => x.id === item.decisionId); return `<div class="activity-item"><span class="activity-rail-icon">${icon(item.action.toLowerCase().includes('evidence') ? 'evidence' : item.action.toLowerCase().includes('decision') ? 'decision' : 'activity', 16)}</span><div class="activity-event-content"><div class="activity-title-row"><strong>${esc(item.action)}</strong><span>${fmtDate(item.timestamp, 'long')}</span></div><p>${esc(item.details)}</p><small>${esc(item.actor)} ${d ? `· <button class="inline-link" data-open-decision="${esc(d.id)}">${esc(d.title)}</button>` : ''}</small></div></div>`; }).join('') : '<div class="empty-state">No activity yet.</div>'}</div></section>
  `;
}

function renderSettings(state, platform) {
  return `
    <section class="page-heading"><div><div class="eyebrow">WORKSPACE CONFIGURATION</div><h1>Settings</h1><p>Manage your workspace, connected products, and preview data.</p></div></section>
    <section class="settings-layout"><div class="settings-main-column">
      <article class="panel settings-panel"><div class="panel-heading"><div><h2>Workspace profile</h2><p>Basic information for this ORBINEX workspace</p></div></div><div class="workspace-profile"><div class="workspace-avatar">A</div><div><strong>${esc(state.workspace || 'ORBINEX workspace')}</strong><small>${platform.mode === 'demo' ? 'Demo organization' : 'Atlassian installation'} · ${state.decisions.length} decisions</small></div>${platform.mode === 'demo' ? '<span class="demo-chip"><i></i> DEMO</span>' : '<span class="live-chip"><i></i> CONNECTED CONTEXT</span>'}</div><div class="settings-info-grid"><div><small>WORKSPACE ID</small><strong>${platform.mode === 'demo' ? 'orbinex-demo-acme' : 'Current Forge installation'}</strong></div><div><small>DATA MODE</small><strong>${platform.mode === 'forge' ? 'Atlassian Forge' : 'Browser local storage'}</strong></div></div></article>
      <article class="panel settings-panel"><div class="panel-heading"><div><h2>Connected products</h2><p>Integration status and required setup</p></div></div><div class="integration-row"><span class="integration-logo jira-logo">${icon('jira', 20)}</span><div><strong>Jira Cloud</strong><small>${platform.mode === 'forge' ? 'Authenticated issue lookup is enabled; refresh linked issue statuses from a decision.' : 'Demo references only.'}</small></div><span class="integration-state ${platform.mode === 'forge' ? 'connected' : ''}">${platform.mode === 'forge' ? 'API available' : 'Demo only'}</span></div><div class="integration-row"><span class="integration-logo confluence-logo">${icon('document', 20)}</span><div><strong>Confluence Cloud</strong><small>${platform.mode === 'forge' ? 'Authenticated page lookup is available when opened from a Confluence macro.' : 'Page references can be attached manually in the demo.'}</small></div><span class="integration-state ${platform.mode === 'forge' ? 'connected' : ''}">${platform.mode === 'forge' ? 'API available' : 'Demo only'}</span></div><div class="integration-row"><span class="integration-logo bitbucket-logo">${icon('git', 20)}</span><div><strong>Bitbucket Cloud</strong><small>Direct Bitbucket API sync is not enabled. Teamwork Graph can surface indexed external pull requests when the source provider is connected.</small></div><span class="integration-state">Reference only</span></div><div class="integration-row"><span class="integration-logo graph-logo">${icon('graph', 20)}</span><div><strong>Teamwork Graph</strong><small>${esc(state.graphStatus?.message || 'Curated Jira hierarchy and development-artifact queries are available. Results are permission-filtered by Teamwork Graph scopes.')}</small></div><span class="integration-state ${state.graphStatus?.connected ? 'connected' : ''}">${state.graphStatus?.connected ? 'API responded' : 'Not verified'}</span></div><div class="integration-actions">${platform.mode === 'forge' ? `<button class="btn btn-secondary btn-sm" data-action="check-teamwork-graph">${icon('refresh', 14)} Check connection</button>` : ''}</div><div class="integration-row"><span class="integration-logo rovo-logo">${icon('spark', 20)}</span><div><strong>Rovo Decision Analyst</strong><small>Agent and MCP action definitions are included in the Forge manifest.</small></div><span class="integration-state included">Included in source</span></div></article>
      <article class="panel settings-panel"><div class="panel-heading"><div><h2>Evidence policy</h2><p>How ORBINEX calculates outcome verdicts</p></div></div><div class="policy-list"><div><span class="policy-check">${icon('check', 14)}</span><div><strong>Accepted metric evidence only</strong><small>Pending and rejected evidence does not establish an outcome.</small></div></div><div><span class="policy-check">${icon('check', 14)}</span><div><strong>Measurement-window validation</strong><small>Out-of-window observations are excluded from the verdict.</small></div></div><div><span class="policy-check">${icon('check', 14)}</span><div><strong>Implementation is not outcome proof</strong><small>Completed Jira issues and merged PRs only affect delivery progress.</small></div></div></div></article>
    </div><aside class="settings-side-column"><article class="panel settings-panel"><div class="panel-heading"><h2>Appearance</h2></div><p class="settings-description">Choose how ORBINEX looks on this device.</p><div class="theme-choice-row"><button class="theme-choice" data-theme-choice="light"><span class="theme-preview light-preview"></span><strong>Light</strong></button><button class="theme-choice" data-theme-choice="dark"><span class="theme-preview dark-preview"></span><strong>Dark</strong></button></div></article>${platform.mode === 'demo' ? `<article class="panel danger-zone"><div class="panel-heading"><h2>Demo data</h2></div><p>Reset this browser's ORBINEX sample workspace to the original demonstration records. This does not affect an Atlassian site.</p><button class="btn btn-danger-outline" data-action="reset-demo">${icon('archive', 15)} Reset demonstration data</button><small>Data is stored in this browser's local storage while in preview mode.</small></article>` : ''}<article class="panel settings-panel"><div class="panel-heading"><h2>Build information</h2></div><div class="build-info"><div><span>Application</span><strong>ORBINEX</strong></div><div><span>Version</span><strong>0.1.0</strong></div><div><span>Verdict engine</span><strong>Deterministic · v1</strong></div><div><span>Storage mode</span><strong>${platform.mode === 'demo' ? 'Local demo data' : 'Forge hosted data'}</strong></div></div></article></aside></section>
  `;
}

function renderMain(state, platform) {
  if (state.activeView === 'decision-detail') return renderDecisionDetail(state, state.selectedDecisionId, platform);
  switch (state.activeView) {
    case 'decisions': return renderDecisionList(state);
    case 'graph': return renderGraph(state, platform);
    case 'evidence': return renderEvidenceCenter(state);
    case 'reports': return renderReports(state);
    case 'activity': return renderActivity(state);
    case 'settings': return renderSettings(state, platform);
    default: return renderOverview(state, platform);
  }
}


function renderHostContext(state) {
  const host = state.hostResource;
  if (!host) return '';
  const matching = state.decisions.filter((decision) => host.type === 'jira'
    ? (decision.linkedJiraIssues || []).some((issue) => String(issue.key).toLowerCase() === String(host.key).toLowerCase())
    : (decision.linkedConfluencePages || []).some((page) => String(page.id) === String(host.id)));
  const productLabel = host.type === 'jira' ? 'Jira issue' : 'Confluence page';
  return `<section class="host-context-banner"><span class="host-context-icon">${icon(host.type === 'jira' ? 'jira' : 'document', 18)}</span><div class="host-context-copy"><strong>${esc(productLabel)} · ${esc(host.key || host.id || '')}</strong><span>${esc(host.title || host.message || 'Atlassian resource context')} ${host.status ? `· ${esc(host.status)}` : ''}</span></div><div class="host-context-links">${matching.length ? matching.map((decision) => `<button class="inline-link" data-open-decision="${esc(decision.id)}">${esc(decision.title)}</button>`).join('') : '<span>No linked ORBINEX decision</span>'}</div></section>`;
}

function renderShell(state, platform) {
  return `
    <div class="app-shell ${state.sidebarCollapsed ? 'sidebar-collapsed' : ''}">
      <aside class="sidebar">
        <div class="brand-row"><div class="brand-mark"><svg width="26" height="26" viewBox="0 0 28 28" fill="none"><path d="M14 3.5 23.2 8.7v10.6L14 24.5l-9.2-5.2V8.7L14 3.5Z" stroke="currentColor" stroke-width="1.7"/><path d="m9 17 5-8 5 8m-8-3h6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="14" cy="14" r="2.1" fill="currentColor"/></svg></div><div class="brand-wordmark"><strong>ORBINEX</strong><small>DECISION INTELLIGENCE</small></div><button class="sidebar-collapse" data-action="toggle-sidebar" title="Collapse sidebar">${icon('menu', 17)}</button></div>
        <div class="workspace-select"><span class="workspace-avatar-small">${esc((state.workspace || 'O').slice(0, 1).toUpperCase())}</span><span class="workspace-text"><strong>${esc(state.workspace || 'ORBINEX workspace')}</strong><small>${platform.mode === 'demo' ? 'Local demo workspace' : 'Atlassian installation'}</small></span></div>
        <div class="nav-section-label">WORKSPACE</div><nav class="main-nav">${navItem('overview', 'Overview', 'grid', state.activeView === 'overview')}${navItem('decisions', 'Decisions', 'decision', ['decisions', 'decision-detail'].includes(state.activeView))}${navItem('graph', 'Decision graph', 'graph', state.activeView === 'graph')}${navItem('evidence', 'Evidence center', 'evidence', state.activeView === 'evidence')}${navItem('reports', 'Outcome reports', 'report', state.activeView === 'reports')}${navItem('activity', 'Activity', 'activity', state.activeView === 'activity')}</nav>
        <div class="sidebar-spacer"></div><div class="sidebar-bottom-card"><div class="sidebar-card-icon">${icon('spark', 16)}</div><strong>Close the loop.</strong><p>Connect what your team decides to the outcomes it creates.</p><button data-nav="graph">Explore relationships ${icon('arrow', 12)}</button></div><nav class="bottom-nav">${navItem('settings', 'Settings', 'settings', state.activeView === 'settings')}</nav>
        <div class="sidebar-profile"><div class="profile-avatar">OR</div><div class="profile-name"><strong>Workspace member</strong><small>Atlassian account</small></div></div>
      </aside>
      <div class="main-shell"><header class="topbar"><div class="topbar-left"><button class="mobile-menu" data-action="toggle-mobile-menu">${icon('menu', 19)}</button><div class="breadcrumb-home">Workspace</div>${icon('chevron', 13)}<span class="breadcrumb-current">${esc(state.activeView === 'decision-detail' ? 'Decision details' : titleCase(state.activeView))}</span></div><div class="topbar-right"><label class="global-search">${icon('search', 16)}<input id="global-search" placeholder="Search decisions..." value="${esc(state.activeView === 'decisions' ? state.search : '')}"/><kbd>⌘ K</kbd></label><button class="topbar-icon-button" title="Notifications" data-action="show-notifications">${icon('bell', 18)}<i></i></button><button class="topbar-icon-button" title="Toggle theme" data-action="toggle-theme">${icon(state.theme === 'dark' ? 'sun' : 'moon', 18)}</button><div class="topbar-divider"></div><div class="topbar-user" aria-label="Workspace member">OR</div></div></header><main class="page-content" id="page-content">${renderHostContext(state)}${renderMain(state, platform)}</main><footer class="app-footer"><span>ORBINEX <b>·</b> From Decisions to Demonstrable Impact</span><span>Preview build 0.1.0 <i></i> ${platform.mode === 'demo' ? 'Demo data' : 'Atlassian workspace'}</span></footer></div>
    </div><div id="modal-root"></div><div id="toast-root" class="toast-root" aria-live="polite"></div>
  `;
}

function parseList(value, kind) {
  return String(value || '').split('\n').map((line) => line.trim()).filter(Boolean).map((line) => {
    if (kind === 'jira') {
      const match = line.match(/^([A-Z][A-Z0-9]+-\d+)(?:\s*\|\s*(.*))?$/i);
      const key = match?.[1] || line;
      return { key, title: match?.[2] || `Jira issue ${key}`, status: 'Linked', url: '' };
    }
    if (kind === 'confluence') {
      const url = line.includes('|') ? line.split('|').slice(1).join('|').trim() : line;
      const id = url.match(/\/pages\/(\d+)/)?.[1] || url.match(/[?&]pageId=(\d+)/)?.[1] || '';
      return { id, title: line.split('|')[0].trim(), url };
    }
    const url = line.includes('|') ? line.split('|').slice(1).join('|').trim() : line;
    const label = line.includes('|') ? line.split('|')[0].trim() : url.split('/').filter(Boolean).pop() || 'Pull request';
    return { id: label, title: label, status: 'OPEN', url };
  });
}

function decisionFormMarkup(decision = null) {
  const editing = Boolean(decision);
  const d = decision || {};
  return `
    <div class="modal-backdrop" data-action="close-modal"><section class="modal modal-wide" role="dialog" aria-modal="true" aria-labelledby="decision-modal-title" data-modal-content>
      <div class="modal-header"><div><div class="eyebrow">${editing ? 'UPDATE RECORD' : 'NEW DECISION'}</div><h2 id="decision-modal-title">${editing ? 'Edit decision' : 'Record a decision'}</h2><p>Define the expected outcome before work is considered successful.</p></div><button class="icon-button" data-action="close-modal" aria-label="Close">${icon('close', 19)}</button></div>
      <form id="decision-form" data-id="${esc(d.id || '')}" novalidate><div class="form-scroll"><div class="form-section-label">01 <span>Decision context</span></div><div class="form-grid"><label class="form-field full"><span>Decision title <b>*</b></span><input name="title" required maxlength="140" placeholder="e.g. Reduce checkout incidents below 0.5%" value="${esc(d.title || '')}"/><small>Use a clear, outcome-oriented title.</small></label><label class="form-field full"><span>Description</span><textarea name="description" rows="2" placeholder="What are you deciding to change?">${esc(d.description || '')}</textarea></label><label class="form-field full"><span>Business problem</span><textarea name="businessProblem" rows="2" placeholder="What problem makes this decision necessary?">${esc(d.businessProblem || '')}</textarea></label><label class="form-field"><span>Owner</span><input name="owner" placeholder="Accountable person" value="${esc(d.owner || '')}"/></label><label class="form-field"><span>Project / team <b>*</b></span><input name="project" required placeholder="e.g. Checkout reliability" value="${esc(d.project || '')}"/></label><label class="form-field"><span>Decision date</span><input type="date" name="decisionDate" value="${esc(d.decisionDate || new Date().toISOString().slice(0, 10))}"/></label></div>
      <div class="form-section-label form-section-space">02 <span>Expected outcome</span></div><div class="form-grid"><label class="form-field full"><span>Expected outcome statement</span><textarea name="expectedOutcome" rows="2" placeholder="Describe the change that would show this decision worked.">${esc(d.expectedOutcome || '')}</textarea></label><label class="form-field"><span>Metric type</span><select name="metricType" id="metric-type"><option value="numeric" ${d.metricType !== 'boolean' ? 'selected' : ''}>Numeric / percentage</option><option value="boolean" ${d.metricType === 'boolean' ? 'selected' : ''}>Boolean (true / false)</option></select></label><label class="form-field"><span>Comparison</span><select name="comparator" id="metric-comparator"><option value="lt" ${d.comparator === 'lt' ? 'selected' : ''}>Less than (&lt;)</option><option value="lte" ${(!d.comparator || d.comparator === 'lte') ? 'selected' : ''}>Less than or equal (≤)</option><option value="gt" ${d.comparator === 'gt' ? 'selected' : ''}>Greater than (&gt;)</option><option value="gte" ${d.comparator === 'gte' ? 'selected' : ''}>Greater than or equal (≥)</option><option value="eq" ${d.comparator === 'eq' ? 'selected' : ''}>Equal to (=)</option><option value="neq" ${d.comparator === 'neq' ? 'selected' : ''}>Not equal to (≠)</option></select></label><label class="form-field" id="baseline-field"><span>Baseline value</span><input type="number" step="any" name="baselineValue" placeholder="e.g. 1.2" value="${esc(d.baselineValue ?? '')}"/></label><label class="form-field" id="target-field"><span>Target value <b>*</b></span><input type="number" step="any" name="targetValue" ${d.metricType === 'boolean' ? 'hidden' : ''} placeholder="e.g. 0.5" value="${esc(d.targetValue ?? '')}"/><select name="targetBoolean" ${d.metricType === 'boolean' ? '' : 'hidden'}><option value="true" ${d.targetValue === true || d.targetValue === 'true' ? 'selected' : ''}>True</option><option value="false" ${d.targetValue === false || d.targetValue === 'false' ? 'selected' : ''}>False</option></select></label><label class="form-field"><span>Measurement unit</span><input name="unit" placeholder="%, ms, hours, count..." value="${esc(d.unit || '')}"/></label></div>
      <div class="form-section-label form-section-space">03 <span>Measurement plan</span></div><div class="form-grid"><label class="form-field"><span>Measurement start <b>*</b></span><input type="date" name="measurementStart" required value="${esc((d.measurementStart || '').slice(0, 10))}"/></label><label class="form-field"><span>Measurement deadline <b>*</b></span><input type="date" name="measurementDeadline" required value="${esc((d.measurementDeadline || '').slice(0, 10))}"/></label><label class="form-field"><span>Outcome review deadline <b>*</b></span><input type="date" name="reviewDeadline" required value="${esc((d.reviewDeadline || '').slice(0, 10))}"/><small>When the owner must submit the evidence and review the result.</small></label></div>
      <div class="form-section-label form-section-space">04 <span>Connected Atlassian references</span></div><div class="form-grid"><label class="form-field"><span>Jira issue keys</span><textarea rows="3" name="jiraRefs" placeholder="PAY-142 | Add payment protection\nPAY-156 | Improve retry handling">${esc((d.linkedJiraIssues || []).map((item) => `${item.key}${item.title ? ` | ${item.title}` : ''}`).join('\n'))}</textarea><small>One per line. Format: KEY-123 | Optional title.</small></label><label class="form-field"><span>Confluence page references</span><textarea rows="3" name="confluenceRefs" placeholder="Decision record | https://your-site.atlassian.net/wiki/...">${esc((d.linkedConfluencePages || []).map((item) => `${item.title} | ${item.url}`).join('\n'))}</textarea><small>One per line: title | page URL.</small></label><label class="form-field full"><span>Bitbucket pull request references</span><textarea rows="2" name="prRefs" placeholder="PR-308 | https://bitbucket.org/workspace/repo/pull-requests/308">${esc((d.linkedPullRequests || []).map((item) => `${item.id || item.title} | ${item.url}`).join('\n'))}</textarea><small>One per line: PR label | pull request URL. These are references, not live Bitbucket sync.</small></label></div>
      <div class="form-error" id="decision-form-error" role="alert"></div></div><div class="modal-footer"><span class="required-note"><b>*</b> Required fields</span><div><button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button type="submit" class="btn btn-primary">${editing ? 'Save changes' : 'Create decision'} ${icon('arrow', 14)}</button></div></div></form>
    </section></div>
  `;
}

function evidenceFormMarkup(decisions, selectedId = '') {
  return `
    <div class="modal-backdrop" data-action="close-modal"><section class="modal" role="dialog" aria-modal="true" aria-labelledby="evidence-modal-title" data-modal-content><div class="modal-header"><div><div class="eyebrow">EVIDENCE CENTER</div><h2 id="evidence-modal-title">Submit evidence</h2><p>Record a measurement or supporting implementation signal.</p></div><button class="icon-button" data-action="close-modal">${icon('close', 19)}</button></div><form id="evidence-form" novalidate><div class="form-scroll"><div class="form-grid"><label class="form-field full"><span>Related decision <b>*</b></span><select name="decisionId" id="evidence-decision-id" required><option value="">Choose a decision</option>${decisions.filter((d) => d.status !== 'archived').map((d) => `<option value="${esc(d.id)}" data-metric-type="${esc(d.metricType || 'numeric')}" ${d.id === selectedId ? 'selected' : ''}>${esc(d.title)}</option>`).join('')}</select></label><label class="form-field"><span>Evidence type</span><select name="evidenceType" id="evidence-type"><option value="outcome_measurement">Outcome measurement</option><option value="implementation_signal">Implementation signal only</option></select></label><label class="form-field"><span>Source</span><select name="sourceType"><option value="manual">Manual submission</option><option value="monitoring">Monitoring source</option><option value="jira">Jira</option><option value="confluence">Confluence</option><option value="bitbucket">Bitbucket</option><option value="other">Other</option></select></label><label class="form-field" id="evidence-value-field"><span>Observed value <b>*</b></span><input id="observed-value-numeric" name="observedValue" type="number" step="any" placeholder="e.g. 0.42"/><select id="observed-value-boolean" name="observedBoolean" hidden disabled><option value="true">True</option><option value="false">False</option></select></label><label class="form-field" id="evidence-unit-field"><span>Measurement unit</span><input name="unit" placeholder="%, ms, hours"/></label><label class="form-field"><span>Measured on <b>*</b></span><input name="measuredAt" type="date" required value="${new Date().toISOString().slice(0, 10)}"/></label><label class="form-field"><span>Source reference</span><input name="sourceReference" placeholder="Dashboard name or source URL"/></label><label class="form-field full"><span>What does this evidence show? <b>*</b></span><textarea name="description" rows="3" required placeholder="Explain the measurement, period, and how it was collected."></textarea></label></div><div class="form-callout"><span class="note-mark">i</span><p>New submissions are marked <strong>Pending review</strong>. Accepting manual evidence records a review decision; ORBINEX does not independently verify the source data.</p></div><div class="form-error" id="evidence-form-error" role="alert"></div></div><div class="modal-footer"><span class="required-note"><b>*</b> Required fields</span><div><button type="button" class="btn btn-secondary" data-action="close-modal">Cancel</button><button class="btn btn-primary" type="submit">Submit evidence ${icon('arrow', 14)}</button></div></div></form></section></div>
  `;
}

function confirmMarkup(title, message, action, id, confirmLabel = 'Confirm') {
  return `<div class="modal-backdrop" data-action="close-modal"><section class="modal modal-confirm" role="dialog" aria-modal="true" data-modal-content><div class="confirm-symbol">${icon('archive', 22)}</div><h2>${esc(title)}</h2><p>${esc(message)}</p><div class="modal-footer"><button class="btn btn-secondary" data-action="close-modal">Cancel</button><button class="btn btn-danger" data-action="${action}" data-id="${esc(id)}">${confirmLabel}</button></div></section></div>`;
}

export function mountApp(platform) {
  const root = document.getElementById('root');
  if (!root) throw new Error('ORBINEX root element was not found.');
  const state = {
    activeView: 'overview', selectedDecisionId: null, graphDecisionId: null,
    decisions: [], evidence: [], activity: [], workspace: 'ORBINEX workspace', hostResource: null, graphStatus: null,
    teamworkGraphResults: {}, twgLoadingDecisionId: null,
    search: '', evidenceSearch: '', evidenceFilter: 'all',
    decisionFilters: { verdict: 'all', project: 'all', sort: 'recent', showArchived: 'active' },
    sidebarCollapsed: localStorage.getItem('orbinex.sidebar') === 'collapsed',
    theme: localStorage.getItem('orbinex.theme') || 'light',
    mobileMenuOpen: false, isLoading: true,
  };

  function applyTheme() {
    document.documentElement.dataset.theme = state.theme;
  }

  function refreshNavCount() {
    const node = $('#nav-pending-count');
    if (node) node.textContent = String(state.evidence.filter((item) => item.verificationStatus === 'pending').length);
  }

  function render() {
    applyTheme();
    root.innerHTML = renderShell(state, platform);
    refreshNavCount();
    if (state.activeView === 'decisions') {
      const search = $('#decision-search');
      if (search) { search.focus({ preventScroll: true }); search.setSelectionRange(search.value.length, search.value.length); }
    }
  }

  function showToast(message, type = 'success') {
    const host = $('#toast-root');
    if (!host) return;
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `<span>${icon(type === 'error' ? 'close' : 'check', 16)}</span><div>${esc(message)}</div><button aria-label="Dismiss">${icon('close', 14)}</button>`;
    host.appendChild(toast);
    const close = () => toast.remove();
    $('button', toast).addEventListener('click', close);
    window.setTimeout(close, 3600);
  }

  function openModal(markup) {
    const host = $('#modal-root');
    host.innerHTML = markup;
    document.body.classList.add('modal-open');
    setTimeout(() => $('input,select,textarea,button', host)?.focus({ preventScroll: true }), 80);
    const type = $('#metric-type', host);
    if (type) type.addEventListener('change', () => {
      const isBoolean = type.value === 'boolean';
      const numeric = $('input[name="targetValue"]', host);
      const boolean = $('select[name="targetBoolean"]', host);
      const baseline = $('#baseline-field', host);
      const comparator = $('#metric-comparator', host);
      const unit = $('input[name="unit"]', host);
      if (numeric) numeric.hidden = isBoolean;
      if (boolean) boolean.hidden = !isBoolean;
      if (baseline) baseline.hidden = isBoolean;
      if (comparator) comparator.disabled = isBoolean;
      if (unit) unit.disabled = isBoolean;
    });
    const evType = $('#evidence-type', host);
    const decisionSelect = $('#evidence-decision-id', host);
    const updateEvidenceFields = () => {
      const show = evType?.value === 'outcome_measurement';
      const metricType = decisionSelect?.selectedOptions?.[0]?.dataset.metricType || 'numeric';
      const booleanMetric = metricType === 'boolean';
      const valueField = $('#evidence-value-field', host);
      const unitField = $('#evidence-unit-field', host);
      if (valueField) valueField.hidden = !show;
      if (unitField) unitField.hidden = !show || booleanMetric;
      const numericInput = $('#observed-value-numeric', host);
      const booleanInput = $('#observed-value-boolean', host);
      if (numericInput) { numericInput.hidden = booleanMetric; numericInput.disabled = booleanMetric || !show; }
      if (booleanInput) { booleanInput.hidden = !booleanMetric; booleanInput.disabled = !booleanMetric || !show; }
    };
    if (evType) evType.addEventListener('change', updateEvidenceFields);
    if (decisionSelect) decisionSelect.addEventListener('change', updateEvidenceFields);
    updateEvidenceFields();
  }

  function closeModal() {
    $('#modal-root').innerHTML = '';
    document.body.classList.remove('modal-open');
  }

  async function loadData() {
    try {
      const data = await platform.getBootstrap();
      state.decisions = data.decisions || [];
      state.evidence = data.evidence || [];
      state.activity = data.activity || [];
      state.workspace = data.workspace || 'ORBINEX workspace';
      state.hostResource = data.hostResource || null;
      state.isLoading = false;
    } catch (error) {
      state.isLoading = false;
      showToast(error.message || 'Could not load workspace data.', 'error');
    }
    render();
  }

  function setView(view) {
    state.activeView = view;
    state.mobileMenuOpen = false;
    if (view === 'decisions') state.search = '';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openDecision(id) {
    state.selectedDecisionId = id;
    state.activeView = 'decision-detail';
    render();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function activeDecision(id) {
    return state.decisions.find((item) => item.id === id);
  }

  async function reload() {
    const data = await platform.getBootstrap();
    state.decisions = data.decisions || [];
    state.evidence = data.evidence || [];
    state.activity = data.activity || [];
    state.workspace = data.workspace || state.workspace;
    state.hostResource = data.hostResource || state.hostResource;
    render();
  }

  async function handleCreateDecision(form) {
    const fd = new FormData(form);
    const value = Object.fromEntries(fd.entries());
    const errorHost = $('#decision-form-error');
    const numeric = value.metricType !== 'boolean';
    const target = numeric ? value.targetValue : value.targetBoolean === 'true';
    if (!value.title.trim()) { errorHost.textContent = 'Decision title is required.'; return; }
    if (!value.project.trim()) { errorHost.textContent = 'Project or team is required.'; return; }
    if (numeric && (value.targetValue === '' || !Number.isFinite(Number(value.targetValue)))) { errorHost.textContent = 'Enter a valid numeric target.'; return; }
    if (!value.measurementStart || !value.measurementDeadline || !value.reviewDeadline) { errorHost.textContent = 'Complete all three dates in the measurement plan.'; return; }
    if (new Date(value.measurementDeadline) < new Date(value.measurementStart)) { errorHost.textContent = 'Measurement deadline must be on or after the measurement start.'; return; }
    if (new Date(value.reviewDeadline) < new Date(value.measurementDeadline)) { errorHost.textContent = 'Review deadline must be on or after the measurement deadline.'; return; }
    const id = form.dataset.id;
    const payload = {
      title: value.title, description: value.description, businessProblem: value.businessProblem,
      expectedOutcome: value.expectedOutcome, metricType: value.metricType, comparator: numeric ? value.comparator : 'eq',
      baselineValue: numeric && value.baselineValue !== '' ? Number(value.baselineValue) : null,
      targetValue: target, unit: numeric ? value.unit : '', owner: value.owner, project: value.project,
      decisionDate: value.decisionDate,
      measurementStart: new Date(`${value.measurementStart}T00:00:00`).toISOString(),
      measurementDeadline: new Date(`${value.measurementDeadline}T23:59:59`).toISOString(),
      reviewDeadline: new Date(`${value.reviewDeadline}T23:59:59`).toISOString(),
      linkedJiraIssues: parseList(value.jiraRefs, 'jira'), linkedConfluencePages: parseList(value.confluenceRefs, 'confluence'), linkedPullRequests: parseList(value.prRefs, 'pr'),
    };
    const submit = $('button[type="submit"]', form);
    submit.disabled = true; submit.textContent = id ? 'Saving…' : 'Creating…';
    try {
      const saved = id ? await platform.updateDecision(id, payload) : await platform.createDecision(payload);
      closeModal(); await reload();
      state.activeView = 'decision-detail'; state.selectedDecisionId = saved.id; render();
      showToast(id ? 'Decision updated.' : 'Decision created.');
    } catch (error) {
      errorHost.textContent = error.message || 'Could not save the decision.';
      submit.disabled = false; submit.innerHTML = `${id ? 'Save changes' : 'Create decision'} ${icon('arrow', 14)}`;
    }
  }

  async function handleAddEvidence(form) {
    const fd = new FormData(form);
    const value = Object.fromEntries(fd.entries());
    const errorHost = $('#evidence-form-error');
    if (!value.decisionId) { errorHost.textContent = 'Choose the decision this evidence supports.'; return; }
    if (!value.description?.trim()) { errorHost.textContent = 'Explain what the evidence shows.'; return; }
    const metric = value.evidenceType === 'outcome_measurement';
    const selectedMetricType = $('#evidence-decision-id option:checked', form)?.dataset.metricType || 'numeric';
    if (metric && selectedMetricType === 'numeric' && (value.observedValue === '' || !Number.isFinite(Number(value.observedValue)))) { errorHost.textContent = 'Enter a valid numeric observed value.'; return; }
    if (!value.measuredAt) { errorHost.textContent = 'Choose the measurement date.'; return; }
    const payload = {
      decisionId: value.decisionId,
      evidenceType: value.evidenceType,
      sourceType: value.sourceType,
      sourceReference: value.sourceReference,
      observedValue: metric ? (selectedMetricType === 'boolean' ? value.observedBoolean === 'true' : Number(value.observedValue)) : null,
      unit: metric && selectedMetricType !== 'boolean' ? value.unit : '',
      description: value.description,
      measuredAt: new Date(`${value.measuredAt}T12:00:00`).toISOString(),
    };
    const submit = $('button[type="submit"]', form);
    submit.disabled = true; submit.textContent = 'Submitting…';
    try {
      await platform.addEvidence(payload);
      closeModal(); await reload();
      showToast('Evidence submitted and queued for review.');
      if (state.activeView === 'decision-detail') render();
    } catch (error) {
      errorHost.textContent = error.message || 'Could not submit evidence.';
      submit.disabled = false; submit.textContent = 'Submit evidence';
    }
  }

  async function reviewEvidence(id, status) {
    try {
      await platform.reviewEvidence(id, status);
      await reload();
      showToast(`Evidence marked ${status}.`);
    } catch (error) { showToast(error.message || 'Evidence review failed.', 'error'); }
  }

  async function syncJiraIssues(id) {
    if (platform.mode !== 'forge') return;
    const decision = activeDecision(id);
    if (!decision || !(decision.linkedJiraIssues || []).length) {
      showToast('This decision has no linked Jira issue keys.', 'error');
      return;
    }
    showToast('Refreshing linked Jira issues…');
    let refreshed = 0;
    let failed = 0;
    const linkedJiraIssues = await Promise.all(decision.linkedJiraIssues.map(async (item) => {
      try {
        const live = await platform.getJiraIssue(item.key);
        refreshed += 1;
        return { ...item, title: live.title || item.title, status: live.status || item.status, jiraProject: live.project || item.jiraProject, issueType: live.issueType || item.issueType, lastSyncedAt: new Date().toISOString() };
      } catch (error) {
        failed += 1;
        return item;
      }
    }));
    try {
      if (refreshed) await platform.updateDecision(id, { ...decision, linkedJiraIssues });
      await reload();
      showToast(`${refreshed} Jira issue${refreshed === 1 ? '' : 's'} refreshed${failed ? `; ${failed} could not be read` : ''}.`, failed && !refreshed ? 'error' : 'success');
    } catch (error) {
      showToast(error.message || 'Could not save refreshed Jira statuses.', 'error');
    }
  }

  async function onAction(action, id) {
    const decision = id ? activeDecision(id) : null;
    switch (action) {
      case 'create-decision': openModal(decisionFormMarkup()); break;
      case 'edit-decision': if (decision) openModal(decisionFormMarkup(decision)); break;
      case 'add-evidence': openModal(evidenceFormMarkup(state.decisions, id || state.selectedDecisionId || '')); break;
      case 'close-modal': closeModal(); break;
      case 'toggle-sidebar': state.sidebarCollapsed = !state.sidebarCollapsed; localStorage.setItem('orbinex.sidebar', state.sidebarCollapsed ? 'collapsed' : 'expanded'); render(); break;
      case 'toggle-mobile-menu': state.mobileMenuOpen = !state.mobileMenuOpen; $('.app-shell')?.classList.toggle('mobile-menu-open', state.mobileMenuOpen); break;
      case 'toggle-theme': state.theme = state.theme === 'dark' ? 'light' : 'dark'; localStorage.setItem('orbinex.theme', state.theme); render(); break;
      case 'show-notifications': showToast('You are all caught up.'); break;
      case 'decision-menu': openModal(`<div class="modal-backdrop" data-action="close-modal"><section class="modal modal-menu" data-modal-content><div class="modal-header"><div><h2>Decision actions</h2><p>${esc(decision?.title || '')}</p></div><button class="icon-button" data-action="close-modal">${icon('close', 18)}</button></div><div class="menu-action-list"><button data-action="edit-decision" data-id="${esc(id)}">${icon('edit', 16)} Edit decision</button><button data-action="toggle-archive" data-id="${esc(id)}">${icon('archive', 16)} ${decision?.status === 'archived' ? 'Restore decision' : 'Archive decision'}</button><button class="danger-action" data-action="ask-delete-decision" data-id="${esc(id)}">${icon('trash', 16)} Delete decision</button></div></section></div>`); break;
      case 'toggle-archive':
        try { await platform.archiveDecision(id); closeModal(); await reload(); showToast(decision?.status === 'archived' ? 'Decision restored.' : 'Decision archived.'); } catch (error) { showToast(error.message, 'error'); }
        break;
      case 'ask-delete-decision': openModal(confirmMarkup('Delete this decision?', 'This removes the decision, its evidence records, and its activity history from this demo workspace. This action cannot be undone.', 'delete-decision', id, 'Delete decision')); break;
      case 'delete-decision':
        try { await platform.deleteDecision(id); closeModal(); state.activeView = 'decisions'; state.selectedDecisionId = null; await reload(); showToast('Decision deleted.'); } catch (error) { showToast(error.message, 'error'); }
        break;
      case 'discover-twg':
        if (platform.mode !== 'forge' || typeof platform.discoverTeamworkGraph !== 'function') {
          showToast('Live Teamwork Graph discovery is available only in the installed Forge app.', 'error');
          break;
        }
        if (!decision || !(decision.linkedJiraIssues || []).length) {
          showToast('Link at least one Jira issue before running Teamwork Graph discovery.', 'error');
          break;
        }
        state.twgLoadingDecisionId = id;
        render();
        try {
          const result = await platform.discoverTeamworkGraph(id);
          state.teamworkGraphResults[id] = result;
          showToast(`Teamwork Graph returned ${(result.relationships || []).length} relationships and ${(result.pullRequests || []).length} pull requests.`);
        } catch (error) {
          showToast(error?.message || 'Teamwork Graph discovery failed.', 'error');
        } finally {
          state.twgLoadingDecisionId = null;
          render();
        }
        break;
      case 'evaluate-decision':
        try { const result = await platform.evaluateDecision(id); await reload(); showToast(`Outcome evaluated: ${verdictLabel(result.verdict)}.`); } catch (error) { showToast(error.message, 'error'); }
        break;
      case 'reset-demo': openModal(confirmMarkup('Reset demo workspace?', 'All browser demo edits will be replaced with the original sample decisions and evidence. No Atlassian site data is affected.', 'confirm-reset-demo', '', 'Reset demo')); break;
      case 'confirm-reset-demo':
        try { await platform.resetDemo(); closeModal(); await reload(); state.activeView = 'overview'; state.selectedDecisionId = null; render(); showToast('Demo workspace reset to the sample data.'); } catch (error) { showToast(error.message, 'error'); }
        break;
      case 'export-csv': exportCsv(); break;
      case 'clear-filters': state.search = ''; state.decisionFilters = { verdict: 'all', project: 'all', sort: 'recent', showArchived: 'active' }; render(); break;
      default: break;
    }
  }

  function exportCsv() {
    const fields = ['title', 'project', 'owner', 'expectedOutcome', 'targetValue', 'unit', 'reviewDeadline', 'verdict', 'actualValue', 'measuredAt', 'evidenceCount'];
    const rows = state.decisions.map((decision) => {
      const result = decisionVerdict(decision, state.evidence);
      return { ...decision, verdict: result.verdict, actualValue: result.actualValue ?? '', measuredAt: result.measuredAt || '', evidenceCount: result.evidenceCount };
    });
    const csv = [fields.join(','), ...rows.map((row) => fields.map((field) => `"${String(row[field] ?? '').replace(/"/g, '""')}"`).join(','))].join('\r\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = `orbinex-outcomes-${new Date().toISOString().slice(0, 10)}.csv`; document.body.appendChild(anchor); anchor.click(); anchor.remove(); URL.revokeObjectURL(url);
    showToast('Outcome report exported as CSV.');
  }

  root.addEventListener('click', async (event) => {
    const forgeLink = event.target.closest('a[href]');
    if (forgeLink && platform.mode === 'forge') {
      event.preventDefault();
      const targetUrl = forgeLink.getAttribute('href');
      if (targetUrl && targetUrl !== '#' && typeof platform.openUrl === 'function') {
        try { await platform.openUrl(targetUrl); }
        catch (error) { showToast(error?.message || 'Could not open this Atlassian resource.', 'error'); }
      }
      return;
    }
    const nav = event.target.closest('[data-nav]');
    if (nav) { setView(nav.dataset.nav); return; }
    const open = event.target.closest('[data-open-decision]');
    if (open) { openDecision(open.dataset.openDecision); return; }
    const review = event.target.closest('[data-review-evidence]');
    if (review) { await reviewEvidence(review.dataset.reviewEvidence, review.dataset.status); return; }
    const action = event.target.closest('[data-action]');
    if (action) {
      if (action.classList.contains('modal-backdrop') && action.dataset.action === 'close-modal' && event.target !== action) return;
      await onAction(action.dataset.action, action.dataset.id);
      return;
    }
    const theme = event.target.closest('[data-theme-choice]');
    if (theme) { state.theme = theme.dataset.themeChoice; localStorage.setItem('orbinex.theme', state.theme); render(); return; }
    const graphNode = event.target.closest('[data-graph-node]');
    if (graphNode && graphNode.dataset.graphNode) {
      if (platform.mode === 'forge' && typeof platform.openUrl === 'function') {
        try { await platform.openUrl(graphNode.dataset.graphNode); }
        catch (error) { showToast(error?.message || 'Could not open this related resource.', 'error'); }
      } else if (platform.mode === 'demo') {
        platform.openUrl?.(graphNode.dataset.graphNode);
      }
    }
  });

  root.addEventListener('submit', async (event) => {
    if (event.target.id === 'decision-form') { event.preventDefault(); await handleCreateDecision(event.target); }
    if (event.target.id === 'evidence-form') { event.preventDefault(); await handleAddEvidence(event.target); }
  });

  root.addEventListener('input', (event) => {
    if (event.target.id === 'decision-search') { state.search = event.target.value; const start = event.target.selectionStart; const end = event.target.selectionEnd; const cursor = event.target; const page = $('#page-content'); page.innerHTML = renderDecisionList(state); const next = $('#decision-search'); next?.focus(); next?.setSelectionRange(start, end); }
    if (event.target.id === 'evidence-search') { state.evidenceSearch = event.target.value; const start = event.target.selectionStart; const end = event.target.selectionEnd; const page = $('#page-content'); page.innerHTML = renderEvidenceCenter(state); const next = $('#evidence-search'); next?.focus(); next?.setSelectionRange(start, end); }
    if (event.target.id === 'global-search') { state.search = event.target.value; }
  });

  root.addEventListener('change', (event) => {
    const id = event.target.id;
    if (id === 'filter-verdict') state.decisionFilters.verdict = event.target.value;
    if (id === 'filter-project') state.decisionFilters.project = event.target.value;
    if (id === 'filter-sort') state.decisionFilters.sort = event.target.value;
    if (id === 'filter-archived') state.decisionFilters.showArchived = event.target.value;
    if (id.startsWith('filter-')) { const page = $('#page-content'); page.innerHTML = renderDecisionList(state); }
    if (id === 'evidence-filter') { state.evidenceFilter = event.target.value; const page = $('#page-content'); page.innerHTML = renderEvidenceCenter(state); }
    if (id === 'graph-decision-select') { state.graphDecisionId = event.target.value; const page = $('#page-content'); page.innerHTML = renderGraph(state, platform); }
  });

  root.addEventListener('keydown', (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); $('#global-search')?.focus(); }
    if (event.key === 'Enter' && event.target.id === 'global-search') { setView('decisions'); }
    if (event.key === 'Escape') closeModal();
  });

  document.addEventListener('click', (event) => {
    if (event.target.matches('.modal-backdrop')) closeModal();
  });

  loadData();
}
