import React, { useEffect, useRef, useState } from 'react';

const navigation = [
  { label: 'Dashboard', href: '/' },
  { label: 'Sitrep Reports', href: '/reports' },
  { label: 'Priority Queue', href: '/priority-queue' },
  { label: 'Resources', href: '/resources' },
  { label: 'Dispatch', href: '/dispatch' },
  { label: 'Export', href: '/export' },
];

const barangays = [
  ['Barobaybay', 'Low', 'Updated 12 min ago', 'low'],
  ['Bell', 'Low', 'Overdue', 'overdue'],
  ['Carigsa', 'Medium', 'Updated 12 min ago', 'medium'],
  ['Casuray', 'Low', 'Updated 12 min ago', 'low'],
  ['Monseratt', 'Medium', 'Updated 12 min ago', 'medium'],
  ['Ponong', 'Low', 'Updated 12 min ago', 'low'],
  ['San Antonio', 'Low', 'Updated 12 min ago', 'low'],
  ['San Francisco', 'Low', 'Updated 12 min ago', 'low'],
  ['San Isidro', 'High', 'Updated 12 min ago', 'high'],
  ['San Jose', 'Low', 'Overdue', 'overdue'],
  ['San Juan', 'Low', 'Updated 12 min ago', 'low'],
  ['San Pantaleon', 'Low', 'Overdue', 'overdue'],
  ['Santa Cruz', 'Low', 'Overdue', 'overdue'],
  ['Santa Lucia', 'High', 'Updated 12 min ago', 'high'],
  ['Santo Domingo', 'Low', 'Updated 12 min ago', 'low'],
];

const advisoryList = [
  {
    id: 'san-isidro-zone-7',
    priority: 'High',
    location: 'San Isidro Zone 7',
    type: 'Flood',
    summary: 'Observed water 3 ft+ · PWD+senior 14',
    resources: 'Resources: Rescue Boat 1 · Ambulance 1 · Pick-up Truck 1',
    reasonTitle: 'Why flagged · Demo approved rule',
    reason:
      'Chronic flood zone + Water ≥ Waist + Vulnerable ≥ 10 → High. Water 3 ft+ and PWD+senior 14 meet thresholds. Chronic flag is demo data, not verified official classification.',
    className: 'high',
    selected: true,
  },
  {
    id: 'sitio-tabog-santa-lucia',
    priority: 'High',
    location: 'Sitio Tabog, Santa Lucia',
    type: 'Flood',
    summary: 'Road impassable',
    resources: 'Resources: Rescue Boat 2 already deployed · BFP Team standby',
    reasonTitle: 'Why flagged',
    reason:
      'Road access is reported impassable. Rescue Boat 2 is already deployed and BFP Team is on standby.',
    className: 'high',
    selected: false,
  },
  {
    id: 'monseratt-corridor',
    priority: 'Medium',
    location: 'Monseratt corridor',
    type: 'Flood',
    summary: 'Flood-response monitoring',
    resources: 'Resources: MDRRMO Team 9 · Drivers 5 · Generator 1',
    reasonTitle: 'Why flagged',
    reason:
      'Flood-response monitoring is active for this corridor. Review conditions and available resources.',
    className: 'medium',
    selected: false,
  },
  {
    id: 'bombon',
    priority: 'Low',
    location: 'Bombon',
    type: 'Flood',
    summary:
      'Boundary sector · External area, not a Magarao barangay. External boundary-sector monitoring',
    resources: 'Resources: MDRRMO Team 9 available',
    reasonTitle: 'Why flagged',
    reason: 'External boundary-sector monitoring; this is not a Magarao barangay.',
    className: 'low',
    selected: false,
  },
];

const reportEntries = [
  [
    'Carigsa · Zone 3 · Sep 19, 10:00 AM',
    'Received snapshot · Verification not specified',
    'Source: Barangay · Channel not recorded',
    'Updated 12 min ago',
  ],
  [
    'Carigsa · Zone 3 · Sep 19, 10:00 AM',
    'Submitted · DEMO-2',
    'Source: Barangay · Channel not recorded',
    'Updated 12 min ago',
  ],
  [
    'Carigsa · Zone 3 · Sep 19, 10:00 AM',
    'Returned for clarification · DEMO-5',
    'Source: Barangay · Channel not recorded',
    'Updated 12 min ago',
  ],
];

const registryRows = [
  { name: 'Barobaybay', zone: '', freshness: 'Updated 12 min ago', flag: 'Unconfigured' },
  { name: 'Bell', zone: '', freshness: 'Overdue · Not received', flag: 'Unconfigured' },
  { name: 'Carigsa', zone: 'Zone 3', freshness: 'Updated 12 min ago', flag: 'Off · Demo' },
  { name: 'Casuray', zone: '', freshness: 'Updated 12 min ago', flag: 'Unconfigured' },
  { name: 'Monseratt', zone: 'Corridor', freshness: 'Updated 12 min ago', flag: 'Off · Demo' },
  { name: 'Ponong', zone: '', freshness: 'Updated 12 min ago', flag: 'Unconfigured' },
  { name: 'San Antonio', zone: '', freshness: 'Updated 12 min ago', flag: 'Unconfigured' },
  { name: 'San Francisco', zone: '', freshness: 'Updated 12 min ago', flag: 'Unconfigured' },
  { name: 'San Isidro', zone: 'Zone 7', freshness: 'Updated 12 min ago', flag: 'On · Demo' },
  { name: 'San Jose', zone: '', freshness: 'Overdue · Not received', flag: 'Unconfigured' },
  { name: 'San Juan', zone: '', freshness: 'Updated 12 min ago', flag: 'Unconfigured' },
  { name: 'San Pantaleon', zone: '', freshness: 'Overdue · Not received', flag: 'Unconfigured' },
  { name: 'Santa Cruz', zone: '', freshness: 'Overdue · Not received', flag: 'Unconfigured' },
  { name: 'Santa Lucia', zone: 'Sitio Tabog', freshness: 'Updated 12 min ago', flag: 'Off · Demo' },
  { name: 'Santo Domingo', zone: '', freshness: 'Updated 12 min ago', flag: 'Unconfigured' },
];

const initialResources = [
  { name: 'Rescue Boat 1', type: 'Watercraft', location: 'MDRRMO Office', status: 'Available' },
  { name: 'Rescue Boat 2', type: 'Watercraft', location: 'Santa Lucia', status: 'Deployed' },
  { name: 'Ambulance 1', type: 'Vehicle', location: 'MDRRMO Office', status: 'Available' },
  { name: 'Pick-up Truck 1', type: 'Vehicle', location: 'MDRRMO Office', status: 'Available' },
  { name: 'Dump Truck 1', type: 'Vehicle', location: 'Carigsa Z3', status: 'Deployed' },
  { name: 'Fire Truck 1 (BFP)', type: 'BFP vehicle', location: 'BFP Station', status: 'Standby' },
  { name: 'VYS Service Vehicle 1', type: 'Vehicle', location: 'Municipal Motor Pool', status: 'Maintenance' },
  { name: 'Gryphon Team 5', type: 'Personnel', location: 'MDRRMO Office', status: 'Available' },
  { name: 'MDRRMO Team 9', type: 'Personnel', location: 'MDRRMO Office', status: 'Available' },
  { name: 'Drivers 5', type: 'Personnel', location: 'Municipal Motor Pool', status: 'Available' },
  { name: 'PNP Mobile 2', type: 'Vehicle', location: 'PNP Station', status: 'Standby' },
  { name: 'Generator 1', type: 'Equipment', location: 'MDRRMO Office', status: 'Available' },
  { name: 'PNP Team', type: 'Personnel', location: 'PNP Station', status: 'Standby' },
  { name: 'BFP Team', type: 'Personnel', location: 'BFP Station', status: 'Standby' },
];

function App() {
  const path = normalizePath(window.location.pathname);
  const page = getPage(path);
  const pageTitles = {
    dashboard: 'FloodNode | Dashboard',
    reports: 'FloodNode | SitRep Reports',
    returnQuestion: 'FloodNode | Return with question',
    enterOnBehalf: 'FloodNode | Enter on behalf',
    priorityQueue: 'FloodNode | Priority Queue',
    resources: 'FloodNode | Resources',
    dispatch: 'FloodNode | Dispatch tracker',
    export: 'FloodNode | PDRRMO Export preview',
    admin: 'FloodNode | Rules and Zone Registry',
  };

  useEffect(() => {
    document.title = pageTitles[page] ?? 'FloodNode';
  }, [page]);

  if (!page) {
    return (
      <div className="app-shell">
        <main className="workspace">
          <h1>Page not found</h1>
          <a className="button" href="/">Return to Dashboard</a>
        </main>
      </div>
    );
  }

  const currentPage = ['returnQuestion', 'enterOnBehalf'].includes(page)
    ? 'Sitrep Reports'
    : page === 'dashboard'
      ? 'Dashboard'
      : page === 'reports'
        ? 'Sitrep Reports'
        : page === 'priorityQueue'
          ? 'Priority Queue'
          : page === 'resources'
            ? 'Resources'
            : page === 'dispatch'
              ? 'Dispatch'
              : page === 'export'
                ? 'Export'
                : '';

  return (
    <>
      <Header currentPage={currentPage} />
      <div className="app-shell">
        <Sidebar isAdmin={page === 'admin'} />
        {page === 'dashboard' && <DashboardPage />}
        {page === 'reports' && <ReportsPage />}
        {page === 'returnQuestion' && <ReturnQuestionPage />}
        {page === 'enterOnBehalf' && <EnterOnBehalfPage />}
        {page === 'priorityQueue' && <PriorityQueuePage />}
        {page === 'resources' && <ResourcesPage />}
        {page === 'dispatch' && <DispatchPage />}
        {page === 'export' && <ExportPage />}
        {page === 'admin' && <AdminRulesPage />}
      </div>
    </>
  );
}

function normalizePath(path) {
  const normalized = path.replace(/\/+$/, '') || '/';
  const legacyPaths = {
    '/index.php': '/',
    '/sitrep-reports.php': '/reports',
    '/return-question.php': '/return-question',
    '/enter-on-behalf.php': '/enter-on-behalf',
    '/priority-queue.php': '/priority-queue',
    '/resources.php': '/resources',
    '/dispatch.php': '/dispatch',
    '/export.php': '/export',
    '/admin.php': '/admin',
  };
  return legacyPaths[normalized] ?? normalized;
}

function getPage(path) {
  const pages = {
    '/': 'dashboard',
    '/reports': 'reports',
    '/return-question': 'returnQuestion',
    '/enter-on-behalf': 'enterOnBehalf',
    '/priority-queue': 'priorityQueue',
    '/resources': 'resources',
    '/dispatch': 'dispatch',
    '/export': 'export',
    '/admin': 'admin',
  };
  return pages[path];
}

function Header({ currentPage }) {
  return (
    <header className="topbar">
      <a className="brand" href="/" aria-label="FloodNode home">
        <img src="/assets/brand-mark.svg" alt="" width="32" height="32" />
        <span>FloodNode</span>
      </a>
      <nav className="primary-nav" aria-label="Main navigation">
        {navigation.map(({ label, href }) => (
          <a
            className={label === currentPage ? 'active' : ''}
            href={href}
            aria-current={label === currentPage ? 'page' : undefined}
            key={label}
          >
            {label}
          </a>
        ))}
      </nav>
      <span className="sync-pill">1 Pending sync</span>
    </header>
  );
}

function Sidebar({ isAdmin = false }) {
  return (
    <aside className="sidebar">
      <div className="municipality">
        <strong>MDRRMO Magarao</strong>
        <span>Municipality of Magarao,</span>
        <span>Camarines Sur, Philippines</span>
      </div>
      <div className="role-badge">{isAdmin ? 'Admin' : 'MDRRMO Focal Person'}</div>
      {!isAdmin && (
        <a className="role-badge sidebar-admin-link" href="/admin">
          Admin
        </a>
      )}
      {isAdmin && (
        <nav className="admin-sidebar-nav" aria-label="Admin sections">
          <a href="#rules">Rules</a>
          <a href="#zone-registry">Zone Registry · panel</a>
          <span>Audit Log</span>
          <a href="#users">Users · access panel</a>
        </nav>
      )}
      <div className="sidebar-spacer" />
      <div className="sidebar-details">
        <p>Snapshot · Last sync 10:00 AM</p>
        <p>
          1 Saved offline
          <br />
          1 Pending sync
          <br />
          0 Failed · 46 Synced
          <br />
          Saved / pending: same report
          <br />
          46 all synced records
        </p>
        <p>
          VHF 142.550 MHz
          <br />
          Ambulance Hotline
          <br />
          0963-258-1103
        </p>
        <p>
          RA 10173
          <br />
          Aggregate counts only
        </p>
      </div>
    </aside>
  );
}

function PageHeading({ children }) {
  return (
    <div className="page-heading">
      <div>
        <h1>{children}</h1>
        <p>Typhoon Demo – Day 2 · Flood · Magarao, Camarines Sur</p>
      </div>
      <div className="timestamp">
        <span>Sep 19, 2026 · 10:00 AM</span>
        <span>Next SitRep due in 03:42:10</span>
      </div>
    </div>
  );
}

function ResourcesPage() {
  const [resources, setResources] = useState(initialResources);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All statuses');
  const [typeFilter, setTypeFilter] = useState('All types');
  const [deploymentLocation, setDeploymentLocation] = useState('');
  const [deploymentError, setDeploymentError] = useState(false);
  const [deploymentMessage, setDeploymentMessage] = useState('');
  const [matchMessage, setMatchMessage] = useState('');
  const [selectedMatchResource, setSelectedMatchResource] = useState(null);
  const matchApprovalButtonRef = useRef(null);

  useEffect(() => {
    if (!selectedMatchResource) {
      return undefined;
    }

    const previousFocus = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedMatchResource(null);
      }
    };

    matchApprovalButtonRef.current?.focus();
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [selectedMatchResource]);

  const statusCounts = resources.reduce((counts, resource) => {
    counts[resource.status] += 1;
    return counts;
  }, { Available: 0, Deployed: 0, Standby: 0, Maintenance: 0 });

  const filteredResources = resources.filter((resource) => {
    const matchesSearch = `${resource.name} ${resource.type} ${resource.location}`
      .toLowerCase()
      .includes(search.trim().toLowerCase());
    const matchesStatus = statusFilter === 'All statuses' || resource.status === statusFilter;
    const matchesType = typeFilter === 'All types' || resource.type === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  function validateDeployment(event) {
    event.preventDefault();
    if (!deploymentLocation) {
      setDeploymentError(true);
      setDeploymentMessage('');
      return;
    }

    setDeploymentError(false);
    setDeploymentMessage(
      'Example validated. Current inventory is unchanged; no deployment was made.',
    );
  }

  function requestMatch(resource) {
    setMatchMessage('');
    setSelectedMatchResource(resource);
  }

  function requestAssignmentApproval() {
    if (!selectedMatchResource) {
      return;
    }

    setMatchMessage(
      `Assignment approval requested for ${selectedMatchResource.name} to San Isidro Zone 7. No asset was assigned or dispatched.`,
    );
    setSelectedMatchResource(null);
  }

  return (
    <main className="workspace resources-workspace">
      <PageHeading>Resource operations</PageHeading>

      <section className="panel resources-summary" aria-label="Resource summary">
        <h2>Resource summary</h2>
        <p className="resources-total">
          {resources.length} total <span>/</span> {statusCounts.Available} Available <span>/</span>{' '}
          {statusCounts.Deployed} Deployed <span>/</span> {statusCounts.Standby} Standby <span>/</span>{' '}
          {statusCounts.Maintenance} Maintenance
        </p>
        <p className="footnote">14 rows; quantities in names do not add rows. Capacities not supplied.</p>
      </section>

      <div className="resource-filters">
        <label className="resource-search">
          <span>Search inventory</span>
          <input
            type="search"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search resource or location"
          />
        </label>
        <label className="resource-filter">
          <span className="visually-hidden">Filter by status</span>
          <select value={statusFilter} onChange={(event) => setStatusFilter(event.target.value)}>
            <option>All statuses</option>
            <option>Available</option>
            <option>Deployed</option>
            <option>Standby</option>
            <option>Maintenance</option>
          </select>
        </label>
        <label className="resource-filter">
          <span className="visually-hidden">Filter by type</span>
          <select value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)}>
            <option>All types</option>
            {[...new Set(resources.map((resource) => resource.type))].map((type) => (
              <option key={type}>{type}</option>
            ))}
          </select>
        </label>
      </div>

      <section className="panel resource-inventory">
        <h2>Resource inventory · {filteredResources.length} operational rows</h2>
        {matchMessage && <p className="notice resource-match-message" role="status">{matchMessage}</p>}
        <div className="resource-table" role="table" aria-label="Resource inventory">
          <div className="resource-table-header" role="row">
            <span role="columnheader">Resource / type</span>
            <span role="columnheader">Location / current assignment</span>
            <span role="columnheader">Status / matching</span>
          </div>
          {filteredResources.map((resource) => {
            const unavailable = ['Deployed', 'Maintenance'].includes(resource.status);
            return (
              <div
                className={`resource-row${resource.status === 'Deployed' ? ' is-deployed' : ''}`}
                role="row"
                key={resource.name}
              >
                <div className="resource-name" role="cell">
                  <strong>{resource.name}</strong>
                  <span>{resource.type}</span>
                </div>
                <span className="resource-location" role="cell">{resource.location}</span>
                <div className="resource-status-cell" role="cell">
                  <span className={`resource-status status-${resource.status.toLowerCase()}`}>
                    {resource.status}
                  </span>
                  <span className="resource-guidance">
                    {resource.status === 'Available'
                      ? 'Human approval to assign'
                      : resource.status === 'Deployed'
                        ? `Already deployed — ${resource.location}`
                        : resource.status === 'Standby'
                          ? 'Human authorization required'
                          : 'Nonassignable · Maintenance'}
                  </span>
                  <button
                    className="action-button resource-match-button"
                    type="button"
                    disabled={unavailable}
                    onClick={() => requestMatch(resource)}
                    aria-label={`Match ${resource.name}`}
                  >
                    Match
                  </button>
                </div>
              </div>
            );
          })}
          {filteredResources.length === 0 && (
            <p className="empty-state resource-empty-state">No resources match these filters.</p>
          )}
        </div>
      </section>

      <div className="resource-bottom-grid">
        <form className="panel deployment-panel" onSubmit={validateDeployment} noValidate>
          <h2>Deployment validation · Unsaved example</h2>
          <label htmlFor="deployment-location">Deployment location · Required for Deployed</label>
          <select
            id="deployment-location"
            className={deploymentError ? 'invalid' : ''}
            value={deploymentLocation}
            onChange={(event) => {
              setDeploymentLocation(event.target.value);
              setDeploymentError(false);
              setDeploymentMessage('');
            }}
            aria-invalid={deploymentError}
          >
            <option value="">Select location</option>
            {['Carigsa Z3', 'Santa Lucia', 'MDRRMO Office', 'BFP Station'].map((location) => (
              <option key={location}>{location}</option>
            ))}
          </select>
          {deploymentError && (
            <p className="deployment-error" role="alert">
              Location is required before marking a resource Deployed.
            </p>
          )}
          {deploymentMessage && <p className="deployment-message" role="status">{deploymentMessage}</p>}
          <button className="action-button" type="submit" disabled={!deploymentLocation}>
            Save change
          </button>
          <p className="footnote">Example only; all 14 current rows remain valid and unchanged.</p>
        </form>

        <section className="panel double-dispatch-panel">
          <h2>Double-dispatch lock</h2>
          <p>Rescue Boat 2 — Santa Lucia; Dump Truck 1 — Carigsa Z3. Already deployed assets are excluded from matching.</p>
          <p>Maintenance is nonassignable. Standby requires human authorization. No automatic allocation.</p>
          <p className="footnote">Advisory only. Final decision rests with MDRRMO/MDRRMC.</p>
        </section>
      </div>

      {selectedMatchResource && (
        <div
          className="resource-match-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              setSelectedMatchResource(null);
            }
          }}
        >
          <section
            className="resource-match-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="resource-match-title"
            aria-describedby="resource-match-notice"
          >
            <h2 id="resource-match-title">Match resource to advisory</h2>
            <span className="priority-chip high">High · San Isidro Zone 7</span>

            <section className="match-candidate-card">
              <h3>{selectedMatchResource.name}</h3>
              <p className="match-candidate-summary">
                {selectedMatchResource.status} · {selectedMatchResource.location}
                {selectedMatchResource.type === 'Watercraft'
                  ? ' · suitable for human review for San Isidro Zone 7 water 3 ft+'
                  : ' · proposed resource for San Isidro Zone 7'}
              </p>
              <p className="match-candidate-muted">
                Proximity not measured · no distance or nearest claim
              </p>
              <p>
                {selectedMatchResource.type === 'Watercraft'
                  ? 'Watercraft suitability for human review; capacity not provided.'
                  : 'Resource suitability and capacity have not been independently verified; human review required.'}
              </p>
              {selectedMatchResource.status === 'Standby' && (
                <p className="match-candidate-muted">Standby resources require human authorization.</p>
              )}
            </section>

            <section className="match-excluded-card" aria-label="Excluded deployed resource">
              <h3>Excluded · Rescue Boat 2</h3>
              <span className="status-chip">Locked · Deployed</span>
              <p>Already deployed — Santa Lucia</p>
              <button className="action-button" type="button" disabled>
                Match
              </button>
            </section>

            <div className="notice resource-match-notice" id="resource-match-notice">
              Human approval required to assign. No asset has been assigned in this preview.
            </div>

            <div className="resource-match-actions">
              <button
                ref={matchApprovalButtonRef}
                className="action-button primary"
                type="button"
                onClick={requestAssignmentApproval}
              >
                Request assignment approval
              </button>
              <button
                className="action-button"
                type="button"
                onClick={() => setSelectedMatchResource(null)}
              >
                Cancel
              </button>
            </div>

            <p className="footnote">
              Advisory only. Final decision rests with MDRRMO/MDRRMC.
            </p>
          </section>
        </div>
      )}
    </main>
  );
}

const initialDispatchTimelines = [
  {
    resource: 'Rescue Boat 2',
    location: 'Santa Lucia · Sitio Tabog',
    stages: [
      { name: 'Approved', actor: 'Focal-01 · Focal', time: '9:40 AM', complete: true },
      { name: 'Assigned', actor: 'Focal-01 · Focal', time: '9:42 AM', complete: true },
      { name: 'Team acknowledged', actor: 'Team lead', time: '9:45 AM', complete: true },
      { name: 'On scene', actor: 'Pending · No actor / time', time: '—', complete: false },
      { name: 'Completed', actor: 'Pending · No actor / time', time: '—', complete: false },
      { name: 'Asset returned', actor: 'Pending · No actor / time', time: '—', complete: false },
    ],
  },
  {
    resource: 'Dump Truck 1',
    location: 'Carigsa Z3',
    stages: [
      { name: 'Approved', actor: 'Focal-01 · Focal', time: '9:40 AM', complete: true },
      { name: 'Assigned', actor: 'Focal-01 · Focal', time: '9:42 AM', complete: true },
      { name: 'Team acknowledged', actor: 'Team lead', time: '9:45 AM', complete: true },
      { name: 'On scene', actor: 'Pending · No actor / time', time: '—', complete: false },
      { name: 'Completed', actor: 'Pending · No actor / time', time: '—', complete: false },
      { name: 'Asset returned', actor: 'Pending · No actor / time', time: '—', complete: false },
    ],
  },
];

function DispatchPage() {
  const [timelines, setTimelines] = useState(initialDispatchTimelines);
  const [stageOwner, setStageOwner] = useState('Team lead');
  const [transitionTime, setTransitionTime] = useState('');
  const [showTimeError, setShowTimeError] = useState(true);
  const [operationalNote, setOperationalNote] = useState('');
  const [auditUpdates, setAuditUpdates] = useState([]);
  const [updateMessage, setUpdateMessage] = useState('');
  const nextStage = timelines[0].stages.find((stage) => !stage.complete)?.name ?? null;

  function recordStageUpdate(event) {
    event.preventDefault();
    if (!transitionTime.trim()) {
      return;
    }

    const displayedTime = new Date(transitionTime).toLocaleTimeString([], {
      hour: 'numeric',
      minute: '2-digit',
    });
    const stage = nextStage;
    const actor = stageOwner.trim() || 'Unspecified role';

    setTimelines((current) =>
      current.map((timeline, index) => index === 0
        ? {
            ...timeline,
            stages: timeline.stages.map((item) => item.name === stage
              ? { ...item, actor, time: displayedTime, complete: true }
              : item),
          }
        : timeline),
    );
    setAuditUpdates((current) => [
      `${displayedTime} · ${actor} recorded ${stage} · Rescue Boat 2${operationalNote.trim() ? ` · ${operationalNote.trim()}` : ''}`,
      ...current,
    ]);
    setTransitionTime('');
    setShowTimeError(false);
    setOperationalNote('');
    setUpdateMessage('Stage update recorded in this preview only. Inventory status was not changed.');
  }

  return (
    <main className="workspace dispatch-workspace">
      <PageHeading>Dispatch tracker</PageHeading>
      <div className="notice dispatch-notice">
        Human-updated dispatch register. Only current seeded Deployed status is authoritative; timelines below are demonstration samples.
      </div>

      <div className="dispatch-layout">
        <div className="dispatch-timelines">
          {timelines.map((timeline) => (
            <section className="panel dispatch-timeline" key={timeline.resource}>
              <h2>{timeline.resource} · Demo dispatch timeline</h2>
              <div className="dispatch-resource-heading">
                <span className="dispatch-deployed">Deployed</span>
                <strong>{timeline.location}</strong>
                <span className="dispatch-demo-chip">Demo timeline sample</span>
              </div>
              <p className="dispatch-updated">Updated 12 min ago · no completion or return is recorded.</p>
              <ol className="dispatch-stage-list">
                {timeline.stages.map((stage) => (
                  <li className="dispatch-stage" key={stage.name}>
                    <img
                      src={stage.complete
                        ? '/assets/dispatch-stage-complete.svg'
                        : '/assets/dispatch-stage-pending.svg'}
                      alt=""
                      width="12"
                      height="12"
                    />
                    <strong>{stage.name}</strong>
                    <span>{stage.actor}</span>
                    <time>{stage.time}</time>
                  </li>
                ))}
              </ol>
              <p className="dispatch-footnote">Sep 19, 2026 · Demo sample times. Inventory remains Deployed.</p>
            </section>
          ))}
        </div>

        <aside className="dispatch-details">
          <form className="panel dispatch-update-panel" onSubmit={recordStageUpdate}>
            <h2>Update stage · Proposed transition</h2>
            <p className="dispatch-proposed-stage">
              Rescue Boat 2 · {nextStage || 'All stages recorded'}
            </p>

            <label>
              Stage owner role identifier
              <input
                type="text"
                value={stageOwner}
                onChange={(event) => setStageOwner(event.target.value)}
                placeholder="e.g. Team lead"
              />
            </label>

            <label>
              Actual transition time
              <input
                type="datetime-local"
                value={transitionTime}
                onChange={(event) => {
                  setTransitionTime(event.target.value);
                  setShowTimeError(!event.target.value);
                  setUpdateMessage('');
                }}
                aria-invalid={showTimeError && !transitionTime}
                aria-describedby={showTimeError && !transitionTime ? 'dispatch-time-error' : undefined}
                required
              />
              {showTimeError && !transitionTime && (
                <span className="dispatch-validation" id="dispatch-time-error">
                  Time is required before recording a stage.
                </span>
              )}
            </label>

            <label>
              Operational note
              <textarea
                value={operationalNote}
                onChange={(event) => setOperationalNote(event.target.value)}
                placeholder="Add an observed status note"
                rows="3"
              />
            </label>

            <button className="action-button" type="submit" disabled={!transitionTime || !nextStage}>
              Record stage update
            </button>
            <p className="dispatch-update-message" role="status">
              {updateMessage || 'No transition is committed in this static state.'}
            </p>
          </form>

          <section className="panel dispatch-summary">
            <h2>Resource summary · 14 rows</h2>
            <p>7 Available · 2 Deployed · 4 Standby · 1 Maintenance</p>
            <p>Rescue Boat 2 — Santa Lucia<br />Dump Truck 1 — Carigsa Z3</p>
            <p className="dispatch-muted">Standby requires human authorization.</p>
          </section>

          <section className="panel dispatch-suggestions">
            <h2>Resource suggestions · Human review</h2>
            <strong>Rescue Boat 1 · Available</strong>
            <p>MDRRMO Office · San Isidro Zone 7 water 3 ft+ suitability</p>
            <strong>Gryphon Team 5 · Available</strong>
            <p>MDRRMO Office · Team support for consideration</p>
            <p className="dispatch-muted dispatch-small">
              Advisory only. Final decision rests with MDRRMO/MDRRMC.
            </p>
          </section>

          <section className="panel dispatch-audit">
            <h2>Audit history · Demo sample</h2>
            <p>9:42 AM · Focal-01 Approved → Assigned · Rescue Boat 2</p>
            <p>9:45 AM · Team lead Assigned → Team acknowledged</p>
            {auditUpdates.map((entry, index) => <p key={`${entry}-${index}`}>{entry}</p>)}
            <p className="dispatch-muted">Demonstration only; not evidence of performed updates.</p>
          </section>
        </aside>
      </div>
    </main>
  );
}

function ExportPage() {
  const [exportMessage, setExportMessage] = useState('');
  const [preparedBy, setPreparedBy] = useState('');
  const [validatedBy, setValidatedBy] = useState('');
  const overdueBarangays = barangays
    .filter(([, , freshness]) => freshness === 'Overdue')
    .map(([name]) => name);

  const csvRows = [
    ['Section', 'Item', 'Value'],
    ['Report', 'Title', 'Flood Situation Report - Draft'],
    ['Report', 'Event', 'Typhoon Demo - Day 2'],
    ['Report', 'Cutoff', 'Sep 19, 2026 10:00 AM'],
    ['Report', 'Hazard type', 'Flood'],
    ['Coverage', 'Barangays received', '11 of 15'],
    ['Coverage', 'Overdue barangays', overdueBarangays.join('; ')],
    ['Flood and evacuation', 'Flooded areas', 'San Isidro; Santa Lucia; Carigsa'],
    ['Flood and evacuation', 'Evacuees / households', '214 / 61'],
    ['Flood and evacuation', 'Vulnerable group entries', 'PWD 11; Seniors 29; Pregnant/lactating 6; Children 0-12 yrs 47'],
    ['Flood and evacuation', 'Impassable road', 'Sitio Tabog, Santa Lucia'],
    ['Flood and evacuation', 'Carigsa Zone 3', 'Knee-deep; updated 12 min ago'],
    ...advisoryList.map((advisory) => ['Advisory · human review', advisory.priority, `${advisory.location} - ${advisory.summary}`]),
    ...initialResources.map((resource) => ['Resource inventory', resource.name, `${resource.status} - ${resource.location}`]),
    ['Communications', 'VHF', '142.550 MHz'],
    ['Communications', 'Ambulance hotline', '0963-258-1103'],
    ['Sign-off', 'Prepared by · role', preparedBy || 'Not entered'],
    ['Sign-off', 'Validated by · role', validatedBy || 'Not entered'],
    ['Notice', 'Status', 'Draft preview only. Seed/reference data; not submitted.'],
    ['Privacy', 'Personal information', 'Aggregate counts only.'],
  ];

  function compileSitrep() {
    setExportMessage(
      'No verified reports are available to compile. This remains a draft using labeled seed/reference data only.',
    );
  }

  function exportCsv() {
    try {
      const escapeCsv = (value) => `"${String(value).replaceAll('"', '""')}"`;
      const contents = csvRows.map((row) => row.map(escapeCsv).join(',')).join('\r\n');
      const url = URL.createObjectURL(new Blob([contents], { type: 'text/csv;charset=utf-8' }));
      const link = document.createElement('a');
      link.href = url;
      link.download = 'magarao-sitrep-draft-preview.csv';
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setExportMessage('Draft preview CSV downloaded. It contains reference data and is not an official submission.');
    } catch (error) {
      console.error('Could not export the SitRep preview as CSV.', error);
      setExportMessage('CSV export failed. Use Export PDF and choose Save as PDF instead.');
    }
  }

  function exportPdf() {
    setExportMessage('Print dialog opened. Choose Save as PDF to export this draft preview.');
    window.print();
  }

  return (
    <main className="workspace export-workspace">
      <PageHeading>Reports / PDRRMO Export</PageHeading>
      <div className="notice export-draft-notice">
        Draft SitRep template preview — official format pending confirmation
      </div>

      <div className="export-actions" aria-label="Export actions">
        <button className="action-button primary" type="button" onClick={compileSitrep}>
          Compile SitRep from verified reports
        </button>
        <button className="action-button" type="button" onClick={exportPdf}>Export PDF</button>
        <button className="action-button" type="button" onClick={exportCsv}>Export CSV</button>
        <span className="export-draft-label">Draft preview · not submitted</span>
      </div>
      {exportMessage && (
        <p className="export-message" role="status">{exportMessage}</p>
      )}

      <div className="export-layout">
        <article className="panel export-document" id="export-document">
          <h2>Situation report document preview</h2>
          <header className="export-government-header">
            <p>Republic of the Philippines · Province of Camarines Sur</p>
            <h3>MUNICIPALITY OF MAGARAO</h3>
            <strong>MUNICIPAL DISASTER RISK REDUCTION AND MANAGEMENT OFFICE</strong>
            <h1>FLOOD SITUATION REPORT · DRAFT</h1>
          </header>
          <h3 className="export-event-title">Typhoon Demo – Day 2</h3>
          <p>Reporting cutoff: Sep 19, 2026 · 10:00 AM · Hazard type: Flood</p>

          <section className="export-document-section">
            <h3>Reporting coverage</h3>
            <p>11 of 15 barangays received · 4 overdue</p>
            <p className="export-muted">{overdueBarangays.join(' · ')} Not received · last-report time unavailable</p>
          </section>

          <section className="export-document-section">
            <h3>Flood and evacuation summary</h3>
            <p>3 flooded: San Isidro, Santa Lucia, Carigsa</p>
            <p>214 evacuees / 61 households · Municipal aggregate</p>
            <p>PWD 11 · Seniors 29 · Pregnant/lactating 6 · Children 0–12 yrs 47</p>
            <p className="export-muted">
              93 group entries · Categories may overlap. No deduplicated vulnerable population is inferred.
            </p>
            <p>1 impassable road: Sitio Tabog, Santa Lucia</p>
            <p>Carigsa Zone 3: Knee-deep · Updated 12 min ago</p>
          </section>

          <section className="export-document-section">
            <h3>Advisories for human review · Four flags</h3>
            {advisoryList.map((advisory) => (
              <div className="export-advisory-row" key={advisory.id}>
                <span className={`tag tag-${advisory.className}`}>{advisory.priority}</span>
                <p>{advisory.location} · {advisory.summary} · Updated 12 min ago</p>
              </div>
            ))}
            <p className="export-muted">Advisory only. Final decision rests with MDRRMO/MDRRMC.</p>
          </section>

          <section className="export-document-section export-resources">
            <h3>Resources · 14 rows</h3>
            <strong>7 Available / 2 Deployed / 4 Standby / 1 Maintenance</strong>
            <div className="export-resource-table" role="table" aria-label="Resource summary">
              {initialResources.map((resource) => (
                <div className="export-resource-row" role="row" key={resource.name}>
                  <span role="cell">{resource.name}</span>
                  <span role="cell">{resource.status}</span>
                  <span role="cell">{resource.location}</span>
                </div>
              ))}
            </div>
          </section>

          <section className="export-document-section">
            <h3>Communications and actions for human review</h3>
            <p>VHF 142.550 MHz · Ambulance Hotline 0963-258-1103</p>
            <p>
              Contact four nonreporting barangays. Review assisted evacuation for San Isidro Zone 7 and access at Sitio Tabog. Authorize any resource allocation before assignment.
            </p>
            <p className="export-muted">Photos omitted in low-bandwidth mode.</p>
          </section>

          <div className="export-signatures">
            <label>
              Prepared by · role
              <input
                type="text"
                value={preparedBy}
                onChange={(event) => setPreparedBy(event.target.value)}
                placeholder="Not entered"
              />
            </label>
            <label>
              Validated by · role
              <input
                type="text"
                value={validatedBy}
                onChange={(event) => setValidatedBy(event.target.value)}
                placeholder="Not entered"
              />
            </label>
          </div>
          <p className="export-legal-note">
            RA 10173 · Aggregate counts only. Local PDRRMO format requires confirmation.
          </p>
        </article>

        <aside className="export-sidebar">
          <section className="panel">
            <h2>Compilation checklist</h2>
            <span className="status-chip">Draft preview</span>
            <p>Use verified reports only when compiling. Received does not mean verified.</p>
            <p>Coverage 11/15 and municipal counts are reference seed data for this preview.</p>
            <p>Confirm the official Camarines Sur PDRRMO template before release.</p>
          </section>
          <section className="panel">
            <h2>Submission history · Seed / Demo</h2>
            <div className="export-history-heading"><strong>Version</strong><strong>Status</strong></div>
            <p>v0.1 Seed · Sep 19, 10:00 AM<br />Submitted by: — · Not submitted</p>
            <p>v0.2 Demo preview · Sep 19, 10:00 AM<br />Submitted by: — · Draft only</p>
            <div className="notice">No actual PDRRMO submission is asserted.</div>
          </section>
          <section className="panel">
            <h2>Format reference</h2>
            <p className="export-muted">
              Generic national SitRep conventions inform this draft. They do not verify a local PDRRMO template.
            </p>
            <p>Prepared and validated role fields remain blank.</p>
          </section>
        </aside>
      </div>
    </main>
  );
}

function AdminRulesPage() {
  const [registry, setRegistry] = useState(registryRows);
  const [editingThresholds, setEditingThresholds] = useState(false);
  const [waterThreshold, setWaterThreshold] = useState('Waist');
  const [vulnerableThreshold, setVulnerableThreshold] = useState('10');
  const [expertTier, setExpertTier] = useState('High');
  const [testRan, setTestRan] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');
  const [isSaved, setIsSaved] = useState(false);

  const systemTier = 'High';

  function markDraftChanged() {
    setIsSaved(false);
    setSavedMessage('');
  }

  function saveDemoEdits() {
    setIsSaved(true);
    setSavedMessage('Draft saved in this browser session. No server data was changed.');
    setEditingThresholds(false);
  }

  function updateRegistryFlag(name, flag) {
    setRegistry((current) =>
      current.map((row) => row.name === name ? { ...row, flag } : row),
    );
    markDraftChanged();
  }

  return (
    <main className="workspace admin-workspace">
      <PageHeading>Rules + Zone Registry</PageHeading>
      <div className="notice admin-notice">
        Admin edits remain drafts until saved. No auto-commit.
      </div>
      <div className="admin-layout">
        <div className="admin-main-column">
          <section className="panel admin-rules-panel" id="rules">
            <h2>If–then flood advisory rules · Demo configurable</h2>
            <h3>Zone type / observed condition / vulnerable threshold → tier</h3>
            <div className="admin-rule-row">
              Chronic flood zone + Water ≥ {waterThreshold} + Vulnerable ≥ {vulnerableThreshold} → High · Demo approved
            </div>
            <div className="admin-rule-row">Any zone + Road impassable + No threshold → High · Draft</div>
            <div className="admin-rule-row">Monitoring corridor + Observed concern + No threshold → Medium · Draft</div>
            <div className="admin-rule-row">Boundary sector + Monitoring only + No threshold → Low · Draft</div>
            <p className="admin-footnote">
              Demo chronic classification is not verified official data. Other demo rules remain draft until Admin saves.
            </p>
            {editingThresholds && (
              <div className="threshold-editor">
                <label>
                  Water threshold
                  <select
                    value={waterThreshold}
                    onChange={(event) => {
                      setWaterThreshold(event.target.value);
                      markDraftChanged();
                    }}
                  >
                    <option>Waist</option>
                    <option>Chest</option>
                    <option>Ankle</option>
                  </select>
                </label>
                <label>
                  Vulnerable threshold
                  <input
                    type="number"
                    min="1"
                    value={vulnerableThreshold}
                    onChange={(event) => {
                      setVulnerableThreshold(event.target.value);
                      markDraftChanged();
                    }}
                  />
                </label>
              </div>
            )}
            <div className="admin-action-row">
              <button
                className="action-button"
                type="button"
                onClick={() => setEditingThresholds((editing) => !editing)}
                aria-expanded={editingThresholds}
              >
                {editingThresholds ? 'Close editor' : 'Edit thresholds'}
              </button>
              <button className="action-button primary" type="button" onClick={saveDemoEdits}>
                Save edits
              </button>
              <span className="admin-save-state">{isSaved ? 'Admin only · Saved demo draft' : 'Admin only · Not saved'}</span>
            </div>
            {savedMessage && <p className="admin-save-message" role="status">{savedMessage}</p>}
            <FreshnessLegend />
          </section>

          <section className="panel registry-panel" id="zone-registry">
            <h2>Zone Registry · 15 Magarao barangays</h2>
            <p className="admin-description">
              Only seeded zones are shown; unprovided zones are not invented. On/off flags are demo configuration.
            </p>
            <div className="registry-grid registry-header" aria-hidden="true">
              <span>Barangay / seeded zone</span>
              <span>Freshness</span>
              <span>Chronic flag</span>
            </div>
            <div className="registry-rows">
              {registry.map((row) => (
                <div className="registry-grid registry-row" key={row.name}>
                  <span className="registry-location">
                    <strong>{row.name}</strong>
                    <span>{row.zone ? ` · ${row.zone}` : ' · No seeded zone'}</span>
                  </span>
                  <span className={row.freshness.startsWith('Overdue') ? 'registry-overdue' : 'registry-freshness'}>
                    {row.freshness}
                  </span>
                  <label className="visually-hidden" htmlFor={`flag-${row.name.replace(/\s+/g, '-')}`}>
                    {row.name} chronic flag
                  </label>
                  <select
                    id={`flag-${row.name.replace(/\s+/g, '-')}`}
                    className="registry-flag"
                    value={row.flag}
                    onChange={(event) => updateRegistryFlag(row.name, event.target.value)}
                  >
                    <option>Unconfigured</option>
                    <option>Off · Demo</option>
                    <option>On · Demo</option>
                  </select>
                </div>
              ))}
            </div>
            <p className="external-zone-note">
              Bombon · Boundary sector · External area · Chronic Off (demo) · Updated 12 min ago. Not a sixteenth barangay.
            </p>
            <button className="action-button primary" type="button" onClick={saveDemoEdits}>
              Save registry edits
            </button>
          </section>
        </div>

        <aside className="admin-side-column">
          <section className="panel admin-test-panel">
            <h2>Test rules · Demo scenario</h2>
            <label className="admin-scenario-label" htmlFor="demo-scenario">Scenario sample</label>
            <select id="demo-scenario" className="admin-scenario-select" defaultValue="San Isidro Zone 7">
              <option>San Isidro Zone 7</option>
            </select>
            <p className="admin-scenario-copy">Water 3 ft+ · Vulnerable 14 · Chronic On (demo)</p>
            <div className="admin-result-chips">
              <span className="admin-chip chip-high">System: {systemTier}</span>
              <label className="visually-hidden" htmlFor="expert-tier">Expert reference tier</label>
              <select
                id="expert-tier"
                className="admin-chip chip-expert"
                value={expertTier}
                onChange={(event) => {
                  setExpertTier(event.target.value);
                  setTestRan(false);
                }}
              >
                <option>High</option>
                <option>Medium</option>
                <option>Low</option>
              </select>
              <span className={`admin-chip ${expertTier === systemTier ? 'chip-match' : 'chip-mismatch'}`}>
                {expertTier === systemTier ? 'Match' : 'Mismatch'}
              </span>
            </div>
            <p className="admin-description">Match / mismatch compares system tier and expert reference.</p>
            {testRan && (
              <p className="admin-test-message" role="status">
                Demo test complete. A single scenario is not validation evidence.
              </p>
            )}
            <div className="notice admin-test-notice">
              1 demo scenario · overall validation not measured · target 85%
            </div>
            <h3>Overall agreement: Not measured</h3>
            <p className="admin-footnote">
              A single match is not validation evidence. Expert reference can be configured by Admin.
            </p>
            <div className="admin-action-row">
              <button className="action-button primary" type="button" onClick={() => setTestRan(true)}>
                Run demo test
              </button>
            </div>
          </section>

          <section className="panel publication-panel" id="audit-log">
            <h2>Publication controls</h2>
            <span className="status-chip">{isSaved ? 'Saved demo draft' : 'Draft edits'}</span>
            <p>Admin review required. No automatic changes to municipal totals or active queue.</p>
            <button className="action-button primary" type="button" onClick={saveDemoEdits}>
              Save edits
            </button>
            {savedMessage && <p className="admin-save-message" role="status">{savedMessage}</p>}
          </section>

          <section className="panel users-panel" id="users">
            <h2>Users · Role/access panel</h2>
            <div>
              <p>Secretary: Mobile Home / New Report / Sync Queue</p>
              <p>Focal: Dashboard / Sitrep Reports / Priority Queue / Resources / Dispatch / Export</p>
              <p>Admin: Focal access plus Rules / Zone Registry / Audit Log / Users</p>
              <p>MDRRMC / IMT: Dashboard / Priority Queue, read-only</p>
            </div>
            <p className="admin-footnote">Intended access model; no enforcement claim. Accounts not configured.</p>
          </section>
        </aside>
      </div>
    </main>
  );
}

function FreshnessLegend() {
  return (
    <div className="freshness-legend">
      <span><i className="dot dot-green" />Updated 12 min ago</span>
      <span><i className="dot dot-amber" />Amber &gt;60 min</span>
      <span><i className="dot dot-red" />Red &gt;180 min</span>
    </div>
  );
}

function DashboardPage() {
  const summaryCards = [
    ['Flooded barangays', '3', 'San Isidro · Santa Lucia · Carigsa'],
    ['Municipal evacuees', '214', 'Individuals / 61 households'],
    ['Vulnerable groups total', '93 group entries', 'Categories may overlap'],
    ['Roads impassable', '1', 'Sitio Tabog, Santa Lucia'],
  ];
  const emptyTables = [
    {
      title: 'Flood observation register',
      columns: ['Barangay / area', 'Observation', 'Reported'],
      message: 'No flood observations recorded.',
    },
    {
      title: 'Resources',
      columns: ['Resource', 'Status', 'Assignment'],
      message: 'No resources to display.',
      count: '0 rows',
    },
  ];

  return (
    <main className="workspace dashboard-workspace">
      <PageHeading>Dashboard</PageHeading>

      <section className="summary-grid" aria-label="Situation summary">
        {summaryCards.map(([label, value, detail]) => (
          <article className="summary-card" key={label}>
            <span>{label}</span>
            <strong>{value}</strong>
            <small>{detail}</small>
          </article>
        ))}
      </section>

      <section className="panel coverage-panel">
        <h2>Reporting coverage · 11 of 15 received</h2>
        <div className="coverage-grid">
          {['Bell', 'San Jose', 'San Pantaleon', 'Santa Cruz'].map((name) => (
            <div className="overdue-card" key={name}>
              <strong>{name}</strong>
              <span>Overdue · Not received</span>
              <span>Last report unavailable</span>
            </div>
          ))}
        </div>
        <a className="button" href="tel:142550">Contact via radio 142.550 MHz</a>
      </section>

      <div className="dashboard-grid">
        <div className="main-column">
          <section className="panel schematic-panel">
            <h2>Magarao barangay schematic · not for navigation</h2>
            <p className="panel-description">
              Editable labeled areas, not geographic boundaries. Priority color and
              no-data overlay are separate.
            </p>
            <div className="legend" aria-label="Priority legend">
              <span className="tag tag-high">High</span>
              <span className="tag tag-medium">Medium</span>
              <span className="tag tag-low">Low</span>
              <span className="tag tag-overdue">Overdue · no data</span>
            </div>
            <div className="barangay-grid">
              {barangays.map(([name, level, age, color]) => (
                <div className={`barangay ${color}`} key={name}>
                  <strong>{name}</strong>
                  <span>{level}</span>
                  <span>{age}</span>
                  {color === 'overdue' && <span>Not received</span>}
                </div>
              ))}
            </div>
            <FreshnessLegend />
            <p className="footnote">
              Overdue: last report unavailable; no observed flood or population values
              inferred.
            </p>
          </section>

          {emptyTables.map(({ title, columns, message, count }) => (
            <section className="panel dashboard-table-panel" key={title}>
              <div className="panel-title-row">
                <h2>{title}</h2>
                {count && <span className="muted">{count}</span>}
              </div>
              <div className="dashboard-table-wrap">
                <table>
                  <thead>
                    <tr>{columns.map((column) => <th key={column}>{column}</th>)}</tr>
                  </thead>
                  <tbody />
                </table>
                <p className="empty-state">{message}</p>
              </div>
            </section>
          ))}
        </div>

        <aside className="side-column">
          <section className="panel queue-panel">
            <h2>Flood advisory queue · 0 items</h2>
            <p className="queue-summary">No active advisories</p>
            <div className="empty-state queue-empty">The priority queue is clear.</div>
            <a className="button" href="/priority-queue">View Priority Queue</a>
          </section>
          <section className="panel">
            <h2>Vulnerable groups · Municipal aggregate</h2>
            <p className="metric-copy">
              PWD 11 · Seniors 29
              <br />
              Pregnant/lactating 6 · Children 0–12 yrs 47
            </p>
            <p className="panel-description">
              93 group entries. Categories may overlap; no deduplicated population
              inferred.
            </p>
          </section>
          <section className="panel">
            <h2>Sync status</h2>
            <p className="sync-copy">
              1 Saved offline · 1 Pending sync
              <br />
              0 Failed · 46 Synced
            </p>
            <p className="panel-description">
              Saved / pending: same report. 46 all synced records, not barangays in
              this event.
            </p>
          </section>
        </aside>
      </div>
    </main>
  );
}

function ReportsPage() {
  const statuses = ['All statuses', 'Draft', 'Submitted', 'Verified', 'Overdue'];

  return (
    <main className="workspace">
      <PageHeading>Sitrep Reports</PageHeading>
      <div className="report-layout">
        <div className="report-list">
          <div className="notice coverage-notice">
            Municipal coverage 11 of 15 received · Demo lifecycle examples do not change
            the snapshot.
          </div>
          <section className="panel lifecycle-panel">
            <h2>Report lifecycle</h2>
            <p>Draft → Submitted → Verified → Included in SitRep</p>
            <p>
              Submitted → Returned for clarification → Submitted · Human verification
              required.
            </p>
          </section>

          <form className="search-row" role="search" method="get" action="/reports">
            <label className="search-field">
              <span>Search reports</span>
              <input
                type="search"
                name="q"
                placeholder="Barangay, zone or reference"
                aria-label="Search reports by barangay, zone or reference"
              />
            </label>
            <label className="status-field">
              <span className="visually-hidden">Filter by status</span>
              <select name="status" aria-label="Filter by status">
                {statuses.map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
          </form>

          <section className="panel register-panel">
            <h2>Barangay receipt register · Authoritative snapshot</h2>
            <FreshnessLegend />
            <div className="register-table-wrap">
              <table className="register-table">
                <thead>
                  <tr>
                    <th>Barangay / zone</th>
                    <th>Observed / receipt / source</th>
                  </tr>
                </thead>
                <tbody />
              </table>
              <p className="empty-state">No report entries to display.</p>
            </div>
            <p className="footnote">
              Receipt is not verification; accepted lifecycle and channel details are
              not supplied.
            </p>
          </section>

          <section className="panel workflow-panel">
            <h2>Demo workflow entries · Not extra accepted reports</h2>
            <p>No demo workflow entries to display.</p>
          </section>
        </div>

        <div className="detail-column">
          <section className="panel detail-panel">
            <h2>Report-detail drawer · Carigsa Zone 3</h2>
            <span className="status-chip">Submitted · Demo</span>
            <h3>DEMO-2 · Carigsa Zone 3</h3>
            <div className="detail-copy">
              <p>Observed Sep 19, 2026 · 10:00 AM</p>
              <p>Updated 12 min ago</p>
              <p>Source: Barangay report · Channel not recorded</p>
            </div>
            <p className="observation">
              Knee-deep water · 1–2 ft approximate. Road access: Not entered.
            </p>
            <div className="detail-copy aggregate-copy">
              <p>Local aggregate data: Not entered</p>
              <p>
                Households / evacuees / PWD / seniors / Children 0–17 /
                pregnant-lactating / trapped / injured / missing
              </p>
            </div>
            <div className="notice">
              Possible duplicate: Carigsa Zone 3 · Sep 19, 10:00 AM. Compare with
              the received entry.
            </div>
            <button className="action-button primary" type="button">Verify</button>
            <a className="action-button action-link" href="/return-question">
              Return with question
            </a>
            <a className="action-button action-link" href="/enter-on-behalf">
              Enter on behalf of barangay
            </a>
            <p className="footnote">
              No verification is recorded by viewing this drawer.
            </p>
          </section>
          <section className="panel aggregate-panel">
            <h2>Municipal aggregate · Read-only</h2>
            <p>3 flooded · 214 individuals / 61 households</p>
            <p>No per-barangay allocations supplied.</p>
          </section>
        </div>
      </div>
    </main>
  );
}

function ReportContext({ mode }) {
  const isReturn = mode === 'return';
  return (
    <div className="return-context">
      <div className="notice">
        Municipal coverage 11 of 15 received · No additional accepted report.
      </div>
      <section className="panel lifecycle-panel">
        <h2>Report lifecycle</h2>
        <p>Draft → Submitted → Verified → Included in SitRep</p>
        <p>Returned for clarification branches from Submitted.</p>
      </section>
      <a
        className="button filter-button"
        href={isReturn ? '/return-question' : '/reports?barangay=Carigsa'}
      >
        Carigsa · Filter active ⌄
      </a>
      <section className="panel filtered-reports">
        <h2>Sitrep Reports · Filtered to Carigsa</h2>
        <FreshnessLegend />
        {reportEntries.map((entry, index) => (
          <article className="report-entry" key={`${entry[1]}-${index}`}>
            {entry.map((line) => <p key={line}>{line}</p>)}
          </article>
        ))}
        <p className="return-observation">
          Knee-deep observation. Local population allocations not provided.
        </p>
        <div className="notice duplicate-notice">
          Duplicate check: compare same zone/time with the received entry before
          accepting.
        </div>
      </section>
    </div>
  );
}

function ReturnQuestionPage() {
  const defaultQuestion =
    'At 10:00 AM in Zone 3, could all vehicles pass, only large vehicles, or was the road impassable?';
  const [question, setQuestion] = useState(defaultQuestion);
  const [wasSent, setWasSent] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    if (!question.trim()) {
      setError('Enter a question before sending.');
      setWasSent(false);
      return;
    }
    setError('');
    setWasSent(true);
  }

  return (
    <main className="workspace return-workspace">
      <PageHeading>Sitrep Reports · Return with question</PageHeading>
      <div className="return-layout">
        <ReportContext mode="return" />
        <section className="panel question-panel">
          <h2>Question to barangay · Carigsa</h2>
          <span className="return-status">Returned for clarification</span>
          <p className="proposed-status">
            {wasSent
              ? 'Demo question recorded · not delivered to a barangay'
              : 'Proposed status after sending · not yet committed'}
          </p>
          <h3>DEMO-2 · Zone 3</h3>
          <p className="question-timestamp">
            Observed Sep 19, 10:00 AM · Updated 12 min ago
          </p>

          {wasSent && (
            <div className="send-confirmation" role="status">
              The question is recorded in this demo view only. No message was sent
              to a barangay.
            </div>
          )}

          <form className="question-form" onSubmit={handleSubmit}>
            <label htmlFor="question">Required question to barangay</label>
            <textarea
              id="question"
              name="question"
              required
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
            />
            {error && <p className="form-error" role="alert">{error}</p>}
            <div className="notice privacy-notice">
              Do not request resident names. Ask only about flood observations and
              aggregate counts.
            </div>
            <div className="question-actions">
              <button className="action-button primary" type="submit">Send question</button>
              <a className="action-button action-link" href="/reports">Cancel</a>
            </div>
          </form>

          <section className="audit-preview">
            <h3>Audit preview</h3>
            <p>
              Focal-01 · MDRRMO Focal Person Submitted → Returned for clarification
              Question {wasSent ? 'recorded' : 'recorded only when sent'}.
            </p>
          </section>
          <p className="footnote">
            Municipal coverage stays 11 of 15. This is a demo clarification state.
          </p>
        </section>
      </div>
    </main>
  );
}

function EnterOnBehalfPage() {
  const [channel, setChannel] = useState('Radio');
  const [relayer, setRelayer] = useState('');
  const [observedTime, setObservedTime] = useState('2026-09-19T10:00');
  const [enteredTime, setEnteredTime] = useState('');
  const [conditions, setConditions] = useState(
    'Knee-deep in Zone 3; confirm road access.',
  );
  const [formError, setFormError] = useState('');
  const [draftPreview, setDraftPreview] = useState(false);

  function handleSubmit(event) {
    event.preventDefault();
    if (!channel) {
      setFormError('Choose a source channel.');
    } else if (!relayer.trim()) {
      setFormError('Enter the authorized reporting official or staff name.');
    } else if (!observedTime) {
      setFormError('Enter when the observation was made.');
    } else if (!enteredTime) {
      setFormError('Enter when this report was recorded.');
    } else if (!conditions.trim()) {
      setFormError('Enter the observed conditions.');
    } else {
      setFormError('');
      setDraftPreview(true);
    }
  }

  return (
    <main className="workspace return-workspace">
      <PageHeading>Sitrep Reports · Enter on behalf</PageHeading>
      <div className="return-layout">
        <ReportContext mode="on-behalf" />
        <section className="panel on-behalf-panel">
          <h2>On-behalf report · Draft</h2>
          <h3>Carigsa · Zone 3 · Flood</h3>
          <p className="on-behalf-updated">Updated 12 min ago</p>
          <div className="notice privacy-warning">
            Aggregate observations only. No resident names or identifying details.
          </div>

          {draftPreview && (
            <div className="send-confirmation" role="status">
              Draft details are complete for preview. This demo does not save or
              submit the report.
            </div>
          )}

          <form className="on-behalf-form" onSubmit={handleSubmit}>
            <fieldset className="channel-field">
              <legend>Source channel · Required</legend>
              <div className="channel-options">
                {['Radio', 'Phone', 'Paper'].map((option) => (
                  <label className="channel-option" key={option}>
                    <input
                      type="radio"
                      name="channel"
                      value={option}
                      checked={channel === option}
                      onChange={() => setChannel(option)}
                      required
                    />
                    <span>{option}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={`form-field ${!relayer && formError ? 'invalid' : ''}`}>
              <label htmlFor="relayer">
                Relayer name · authorized reporting official/staff only *
              </label>
              <input
                id="relayer"
                name="relayer"
                type="text"
                value={relayer}
                onChange={(event) => setRelayer(event.target.value)}
                placeholder="Enter reporting official / staff name"
                autoComplete="name"
                required
              />
              {!relayer && formError && (
                <span className="field-hint error-hint">
                  Required: identify the authorized relayer.
                </span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="observed-time">Observed time</label>
              <input
                id="observed-time"
                name="observed_time"
                type="datetime-local"
                value={observedTime}
                onChange={(event) => setObservedTime(event.target.value)}
                required
              />
            </div>

            <div className={`form-field ${!enteredTime && formError ? 'invalid' : ''}`}>
              <label htmlFor="entered-time">
                Entered time · distinct from observation
              </label>
              <input
                id="entered-time"
                name="entered_time"
                type="datetime-local"
                value={enteredTime}
                onChange={(event) => setEnteredTime(event.target.value)}
                required
              />
              {!enteredTime && formError && (
                <span className="field-hint error-hint">Required before saving.</span>
              )}
            </div>

            <p className="entered-by">Entered by: Focal-01 · MDRRMO Focal Person</p>
            <div className="notice provenance-notice">
              Entered by focal person via {channel.toLowerCase()}
            </div>
            <p className="field-hint provenance-hint">
              Provenance badge preview · will apply when the draft is saved.
            </p>

            <div className="form-field">
              <label htmlFor="conditions">Observed conditions</label>
              <textarea
                id="conditions"
                name="conditions"
                value={conditions}
                onChange={(event) => setConditions(event.target.value)}
                required
              />
            </div>
            <p className="field-hint population-note">
              Local population counts: Not entered. No municipal totals copied into
              this report.
            </p>
            <div className="notice duplicate-notice">
              Duplicate check: same Carigsa Zone 3 / Sep 19, 10:00 AM. Compare
              before accepting.
            </div>
            {formError && <p className="form-error" role="alert">{formError}</p>}

            <button className="action-button draft-button" type="submit">
              Save on-behalf draft
            </button>
            <a className="action-button action-link" href="/reports">Cancel</a>
          </form>
        </section>
      </div>
    </main>
  );
}

function PriorityQueuePage() {
  const params = new URLSearchParams(window.location.search);
  const requestedPriority = params.get('priority') ?? 'All priorities';
  const requestedBarangay = params.get('barangay') ?? 'All barangays';
  const priorities = ['All priorities', 'High', 'Medium', 'Low'];
  const barangayOptions = [
    'All barangays',
    'San Isidro Zone 7',
    'Sitio Tabog, Santa Lucia',
    'Monseratt corridor',
    'Bombon',
  ];
  const [priorityFilter, setPriorityFilter] = useState(
    priorities.includes(requestedPriority) ? requestedPriority : 'All priorities',
  );
  const [barangayFilter, setBarangayFilter] = useState(
    barangayOptions.includes(requestedBarangay) ? requestedBarangay : 'All barangays',
  );
  const [actionMessage, setActionMessage] = useState('');
  const [pendingApproval, setPendingApproval] = useState(null);
  const [pendingOverride, setPendingOverride] = useState(null);
  const [overrideTier, setOverrideTier] = useState('Medium');
  const [overrideJustification, setOverrideJustification] = useState('');
  const [overrideError, setOverrideError] = useState('');
  const confirmButtonRef = useRef(null);

  const visibleAdvisories = advisoryList.filter((advisory) => {
    const matchesPriority =
      priorityFilter === 'All priorities' || advisory.priority === priorityFilter;
    const matchesBarangay =
      barangayFilter === 'All barangays' || advisory.location === barangayFilter;
    return matchesPriority && matchesBarangay;
  });
  const priorityCounts = visibleAdvisories.reduce(
    (counts, advisory) => ({
      ...counts,
      [advisory.priority]: counts[advisory.priority] + 1,
    }),
    { High: 0, Medium: 0, Low: 0 },
  );
  const selectedAdvisory =
    visibleAdvisories.find((advisory) => advisory.selected) ?? visibleAdvisories[0];

  useEffect(() => {
    if (!pendingApproval && !pendingOverride) {
      return undefined;
    }

    const previousFocus = document.activeElement;
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setPendingApproval(null);
      }
    };

    confirmButtonRef.current?.focus();
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (previousFocus instanceof HTMLElement) {
        previousFocus.focus();
      }
    };
  }, [pendingApproval, pendingOverride]);

  function updateFilters(nextPriority, nextBarangay) {
    const nextParams = new URLSearchParams();
    if (nextPriority !== 'All priorities') {
      nextParams.set('priority', nextPriority);
    }
    if (nextBarangay !== 'All barangays') {
      nextParams.set('barangay', nextBarangay);
    }
    const query = nextParams.toString();
    window.history.replaceState(
      null,
      '',
      `${window.location.pathname}${query ? `?${query}` : ''}`,
    );
  }

  function handleAction(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const action = event.nativeEvent.submitter?.value;
    const advisoryId = new FormData(form).get('advisory_id');
    const advisory = advisoryList.find((item) => item.id === advisoryId);
    const allowedActions = ['Approve', 'Override', 'Forward to dispatch'];

    if (!allowedActions.includes(action) || !advisory) {
      setActionMessage('The requested queue action is invalid.');
      return;
    }

    setActionMessage(
      `${action} requested for ${advisory.location}. No action was committed; human confirmation is required.`,
    );
  }

  function confirmApproval() {
    if (!pendingApproval) {
      return;
    }
    setActionMessage(
      `${pendingApproval.location} approved in this demo. Confirmation recorded; no resources were dispatched.`,
    );
    setPendingApproval(null);
  }

  function openOverride(advisory) {
    setActionMessage('');
    setOverrideTier(
      advisory.priority === 'High' ? 'Medium' : advisory.priority === 'Medium' ? 'Low' : 'Medium',
    );
    setOverrideJustification('');
    setOverrideError('');
    setPendingOverride(advisory);
  }

  function confirmOverride() {
    if (!pendingOverride) {
      return;
    }
    if (!overrideJustification.trim()) {
      setOverrideError('A justification is required to confirm an override.');
      return;
    }
    setActionMessage(
      `${pendingOverride.location} override to ${overrideTier} recorded in this demo with justification. No dispatch was committed.`,
    );
    setPendingOverride(null);
  }

  return (
    <main className="workspace priority-workspace">
      <PageHeading>Priority Queue</PageHeading>
      <div className="notice priority-notice">
        Advisory only. Final decisions remain with MDRRMO/MDRRMC.
      </div>
      {actionMessage && (
        <div className="notice priority-action-message" role="status">
          {actionMessage}
        </div>
      )}

      <form className="priority-toolbar" onSubmit={(event) => event.preventDefault()}>
        <label>
          <span className="visually-hidden">Filter by priority</span>
          <select
            name="priority"
            aria-label="Filter by priority"
            value={priorityFilter}
            onChange={(event) => {
              const nextPriority = event.target.value;
              setPriorityFilter(nextPriority);
              updateFilters(nextPriority, barangayFilter);
            }}
          >
            {priorities.map((priority) => <option key={priority}>{priority}</option>)}
          </select>
        </label>
        <label>
          <span className="visually-hidden">Filter by barangay</span>
          <select
            name="barangay"
            aria-label="Filter by barangay"
            value={barangayFilter}
            onChange={(event) => {
              const nextBarangay = event.target.value;
              setBarangayFilter(nextBarangay);
              updateFilters(priorityFilter, nextBarangay);
            }}
          >
            {barangayOptions.map((barangay) => <option key={barangay}>{barangay}</option>)}
          </select>
        </label>
        <p className="queue-count">
          {visibleAdvisories.length} items · {priorityCounts.High} High /
          {' '}{priorityCounts.Medium} Medium / {priorityCounts.Low} Low
        </p>
        <a className="button review-rules" href="#review-rules">Review rules</a>
      </form>

      <div className="priority-layout">
        <section className="panel queue-panel">
          <h2>Flood advisory queue · {visibleAdvisories.length} items</h2>
          {visibleAdvisories.length === 0 ? (
            <p className="empty-state">No advisories match these filters.</p>
          ) : (
            visibleAdvisories.map((advisory) => (
              <article
                className={`advisory-item ${advisory.selected ? 'selected' : ''}`}
                key={advisory.id}
              >
                <div className="advisory-heading">
                  <span className={`priority-chip ${advisory.className}`}>
                    {advisory.priority}
                  </span>
                  <strong>{advisory.location}</strong>
                  <span className="type-chip">{advisory.type}</span>
                  <span className="updated-label">Updated 12 min ago</span>
                </div>
                <p className="advisory-summary">{advisory.summary}</p>
                <p className="advisory-resources">{advisory.resources}</p>
                <details className="flag-reason" open={advisory.selected}>
                  <summary>{advisory.reasonTitle}</summary>
                  <p>{advisory.reason}</p>
                </details>
                <form className="advisory-actions" onSubmit={handleAction}>
                  <input type="hidden" name="advisory_id" value={advisory.id} />
                  <button
                    className="action-button primary"
                    name="queue_action"
                    value="Approve"
                    type="submit"
                    onClick={(event) => {
                      event.preventDefault();
                      setActionMessage('');
                      setPendingApproval(advisory);
                    }}
                  >
                    Approve
                  </button>
                  <button
                    className="action-button"
                    name="queue_action"
                    value="Override"
                    type="submit"
                    onClick={(event) => {
                      event.preventDefault();
                      openOverride(advisory);
                    }}
                  >
                    Override
                  </button>
                  <button
                    className="action-button"
                    name="queue_action"
                    value="Forward to dispatch"
                    type="submit"
                  >
                    Forward to dispatch
                  </button>
                </form>
                <p className="advisory-disclaimer">
                  Advisory only. Final decision rests with MDRRMO/MDRRMC.
                </p>
              </article>
            ))
          )}
          <FreshnessLegend />
        </section>

        <aside className="priority-sidebar">
          <section className="panel selected-detail">
            <h2>Selected advisory detail</h2>
            {selectedAdvisory ? (
              <>
                <span className={`priority-chip ${selectedAdvisory.className}`}>
                  {selectedAdvisory.priority}
                </span>
                <strong>{selectedAdvisory.location}</strong>
                <p>
                  {selectedAdvisory.summary}
                  <br />
                  Updated 12 min ago
                </p>
                <div className="notice detail-warning">
                  Consider assisted evacuation. Human decision required.
                </div>
                <p>Review access and available resources. No automatic dispatch.</p>
                <p className="footnote">
                  Advisory only. Final decision rests with MDRRMO/MDRRMC.
                </p>
              </>
            ) : (
              <p className="empty-state">No advisory matches the current filters.</p>
            )}
          </section>

          <section className="panel snapshot-panel">
            <h2>Municipal snapshot · Read-only</h2>
            <p>
              11 of 15 received · 3 flooded
              <br />
              214 individuals / 61 households
              <br />
              93 group entries · Categories may overlap
            </p>
            <p className="panel-description">
              Overdue: Bell, San Jose, San Pantaleon, Santa Cruz. Last report unavailable.
            </p>
          </section>

          <section className="panel resource-summary">
            <h2>Resources · 14 rows</h2>
            <p>7 Available / 2 Deployed / 4 Standby / 1 Maintenance</p>
            <p>
              Rescue Boat 2 — Santa Lucia
              <br />
              Dump Truck 1 — Carigsa Z3
            </p>
          </section>

          <div className="notice priority-safety-note" id="review-rules">
            Approvals and overrides require human confirmation. Forwarding does not
            assign an asset.
          </div>
        </aside>
      </div>

      {pendingApproval && (
        <div className="approval-backdrop" role="presentation">
          <section
            className="approval-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="approval-title"
          >
            <h2 id="approval-title">Approve this advisory?</h2>
            <div className="approval-advisory">
              <span className={`priority-chip ${pendingApproval.className}`}>
                {pendingApproval.priority}
              </span>
              <strong>{pendingApproval.location}</strong>
            </div>
            <p className="approval-summary">
              {pendingApproval.summary} · Updated 12 min ago
            </p>
            <section className="approval-reason">
              <h3>{pendingApproval.reasonTitle}</h3>
              <p>{pendingApproval.reason}</p>
              {pendingApproval.id === 'san-isidro-zone-7' && (
                <p className="approval-footnote">
                  Demo chronic flag; official classification not verified.
                </p>
              )}
            </section>
            <div className="notice approval-human-note">
              Approval is a human decision. It does not dispatch a resource automatically.
            </div>
            <section className="approval-audit">
              <h3>Audit record preview</h3>
              <p>Actor: Focal-01 · MDRRMO Focal Person</p>
              <p>
                Item: {pendingApproval.location} Before: Awaiting review → After:
                {' '}Approved · {pendingApproval.priority} Time: Recorded on confirmation
              </p>
            </section>
            <div className="approval-actions">
              <button
                ref={confirmButtonRef}
                className="action-button primary"
                type="button"
                onClick={confirmApproval}
              >
                Confirm approval
              </button>
              <button
                className="action-button"
                type="button"
                onClick={() => setPendingApproval(null)}
              >
                Cancel
              </button>
            </div>
            <p className="approval-uncommitted">Not committed until confirmed.</p>
            <p className="footnote">
              Advisory only. Final decision rests with MDRRMO/MDRRMC.
            </p>
          </section>
        </div>
      )}

      {pendingOverride && (
        <div className="approval-backdrop" role="presentation">
          <section
            className="approval-dialog override-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="override-title"
          >
            <h2 id="override-title">Override advisory tier</h2>
            <strong className="override-location">
              {pendingOverride.location} · Current {pendingOverride.priority}
            </strong>
            <p className="approval-summary">
              {pendingOverride.summary} · Updated 12 min ago
            </p>

            <fieldset className="override-tier-field">
              <legend>New tier</legend>
              <div className="override-tier-options">
                {['High', 'Medium', 'Low'].map((tier) => (
                  <label className="override-tier-option" key={tier}>
                    <input
                      type="radio"
                      name="override-tier"
                      value={tier}
                      checked={overrideTier === tier}
                      onChange={() => setOverrideTier(tier)}
                    />
                    <span>{tier}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={`form-field ${overrideError ? 'invalid' : ''}`}>
              <label htmlFor="override-justification">Required justification note *</label>
              <textarea
                id="override-justification"
                value={overrideJustification}
                onChange={(event) => {
                  setOverrideJustification(event.target.value);
                  if (event.target.value.trim()) {
                    setOverrideError('');
                  }
                }}
                placeholder="Explain the observed basis for this change"
                required
                aria-describedby={overrideError ? 'override-error' : undefined}
              />
              {overrideError && (
                <span className="field-hint error-hint" id="override-error" role="alert">
                  {overrideError}
                </span>
              )}
            </div>

            <section className="approval-audit">
              <h3>Audit before → after preview</h3>
              <p>
                {pendingOverride.priority} → {overrideTier} · Proposed, not saved
              </p>
              <p>
                Focal-01 · MDRRMO Focal Person Item: {pendingOverride.location}
                {' '}Justification: {overrideJustification.trim() || 'Not entered'}
              </p>
            </section>
            <div className="notice approval-human-note">
              Human review only. No override or dispatch is committed by opening this state.
            </div>
            <div className="approval-actions">
              <button
                ref={confirmButtonRef}
                className="action-button primary"
                type="button"
                onClick={confirmOverride}
              >
                Confirm override
              </button>
              <button
                className="action-button"
                type="button"
                onClick={() => setPendingOverride(null)}
              >
                Cancel
              </button>
            </div>
            <p className="footnote">
              Advisory only. Final decision rests with MDRRMO/MDRRMC.
            </p>
          </section>
        </div>
      )}
    </main>
  );
}

export default App;
