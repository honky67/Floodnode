import React, { useEffect, useState } from 'react';

const draftStorageKey = 'floodnode-secretary-draft-v1';

const defaultSecretaryDraft = {
  barangay: 'Carigsa',
  zone: 'Zone 3',
  observedAt: '2026-09-19T10:00',
  waterLevel: 'Knee · 1–2 ft',
  roadPassability: '',
  counts: {
    households: '',
    evacuees: '12',
    pwd: '13',
    seniors: '',
    children: '',
    pregnant: '',
    trapped: '',
    injured: '',
    missing: '',
  },
  evacuationCenter: '',
  notes: 'Knee-deep water observed in Carigsa Zone 3 at 10:00 AM. Road access not yet entered.',
  photoName: 'carigsa-z3.jpg',
  privacyConfirmed: false,
  lowBandwidth: true,
  savedOffline: true,
  queued: false,
};

const secretaryRoutes = {
  login: '/secretary/login',
  home: '/secretary/home',
  offlineHome: '/secretary/home/offline',
  location: '/secretary/report/location',
  water: '/secretary/report/water',
  counts: '/secretary/report/counts',
  notes: '/secretary/report/notes',
  review: '/secretary/report/review',
  receipt: '/secretary/report/receipt',
  syncQueue: '/secretary/sync-queue',
};

const overdueReportNames = ['Bell', 'San Jose', 'San Pantaleon', 'Santa Cruz'];

const demoReports = [
  { status: 'Draft', label: 'DEMO-DRAFT-01 · Demo', action: 'Continue draft', target: 'location' },
  { status: 'Queued offline', label: 'FN-MAG-20260919-001 · Demo', action: 'View report', target: 'receipt' },
  { status: 'Synced', label: 'DEMO-SYNC-46 · Demo', action: 'View report', target: 'receipt' },
  { status: 'Returned for clarification', label: 'DEMO-RETURN-01 · Demo', note: 'Please clarify road passability.', action: 'View report', target: 'review' },
];

function readSecretaryDraft() {
  try {
    const stored = window.localStorage.getItem(draftStorageKey);
    if (!stored) {
      return { draft: defaultSecretaryDraft, error: '' };
    }

    const parsed = JSON.parse(stored);
    return {
      draft: {
        ...defaultSecretaryDraft,
        ...parsed,
        counts: { ...defaultSecretaryDraft.counts, ...parsed.counts },
      },
      error: '',
    };
  } catch (error) {
    console.error('Could not restore the saved barangay report.', error);
    return {
      draft: defaultSecretaryDraft,
      error: 'The saved draft could not be read. Changes will remain in this session only.',
    };
  }
}

function SecretaryApp() {
  const [route, setRoute] = useState(() =>
    window.location.pathname === '/' || window.location.pathname === '/secretary'
      ? secretaryRoutes.login
      : window.location.pathname,
  );
  const [initialState] = useState(readSecretaryDraft);
  const [draft, setDraft] = useState(initialState.draft);
  const [storageMessage, setStorageMessage] = useState(initialState.error);
  const [language, setLanguage] = useState('English');
  const [loginUsername, setLoginUsername] = useState('');
  const [loginPin, setLoginPin] = useState('');
  const [showPin, setShowPin] = useState(false);
  const [stayOffline, setStayOffline] = useState(true);
  const [loginMessage, setLoginMessage] = useState('');
  const [syncMessage, setSyncMessage] = useState('');
  const [showCountError, setShowCountError] = useState(true);
  const [privacyError, setPrivacyError] = useState(false);

  useEffect(() => {
    document.title = `FloodNode | ${getSecretaryTitle(route)}`;
  }, [route]);

  useEffect(() => {
    const onPopState = () => setRoute(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(draftStorageKey, JSON.stringify(draft));
    } catch (error) {
      console.error('Could not save the barangay report on this device.', error);
      setStorageMessage('This device could not save the draft. Keep this page open and try again.');
    }
  }, [draft]);

  function navigate(target) {
    const nextRoute = secretaryRoutes[target] ?? target;
    window.history.pushState(null, '', nextRoute);
    setRoute(nextRoute);
    window.scrollTo(0, 0);
  }

  function updateDraft(patch) {
    setDraft((current) => ({ ...current, ...patch }));
    setStorageMessage('');
  }

  function updateCount(key, value) {
    const normalized = value === '' ? '' : String(Math.max(0, Math.floor(Number(value) || 0)));
    setDraft((current) => ({ ...current, counts: { ...current.counts, [key]: normalized } }));
    setStorageMessage('');
    setShowCountError(true);
  }

  function saveOffline() {
    updateDraft({ savedOffline: true });
    navigate('home');
  }

  function submitReport(event) {
    event.preventDefault();
    if (!draft.privacyConfirmed || !draft.roadPassability) {
      setPrivacyError(!draft.privacyConfirmed);
      return;
    }
    updateDraft({ queued: true, savedOffline: true });
    navigate('receipt');
  }

  const isLogin = route === secretaryRoutes.login;
  const isHome = route === secretaryRoutes.home || route === secretaryRoutes.offlineHome;
  const isLocation = route === secretaryRoutes.location;
  const isWater = route === secretaryRoutes.water;
  const isCounts = route === secretaryRoutes.counts;
  const isNotes = route === secretaryRoutes.notes;
  const isReview = route === secretaryRoutes.review;
  const isReceipt = route === secretaryRoutes.receipt;
  const isSyncQueue = route === secretaryRoutes.syncQueue;
  const isLowBandwidthHome = route === secretaryRoutes.offlineHome;
  const activeSection = isHome
    ? 'home'
    : isSyncQueue
      ? 'syncQueue'
      : isLocation || isWater || isCounts || isNotes || isReview || isReceipt
        ? 'newReport'
        : '';
  const countInvalid =
    draft.counts.evacuees !== '' &&
    draft.counts.pwd !== '' &&
    Number(draft.counts.pwd) > Number(draft.counts.evacuees);
  const step = isLocation ? 1 : isWater ? 2 : isCounts ? 3 : isNotes ? 4 : 0;

  const headerTitle = isLogin
    ? 'FloodNode'
    : isReceipt
      ? 'Submission receipt'
      : isHome
        ? 'MDRRMO Magarao'
        : isSyncQueue
          ? 'Sync Queue'
          : 'New report';

  return (
    <div className={`secretary-app${isLogin ? ' secretary-login-app' : ''}`}>
      <header className="secretary-header">
        <span className="secretary-mark" aria-hidden="true">≋</span>
        <strong>{headerTitle}</strong>
      </header>

      <main className="secretary-main">
        {!isLogin && (
          <>
            <div className="secretary-role-row">
              <span className="secretary-role">Barangay Secretary</span>
              <span className="secretary-offline-pill">{isLowBandwidthHome ? 'Offline' : 'Offline ready'}</span>
            </div>
            <nav className="secretary-languages" aria-label="Language">
              {['English', 'Filipino', 'Bikol'].map((option) => (
                <button
                  type="button"
                  className={language === option ? 'is-selected' : ''}
                  aria-pressed={language === option}
                  onClick={() => setLanguage(option)}
                  key={option}
                >
                  {option}
                </button>
              ))}
            </nav>
            <nav className="secretary-tabs" aria-label="Secretary navigation">
              <SecretaryNavButton
                active={activeSection === 'home'}
                onClick={() => navigate(draft.lowBandwidth ? 'offlineHome' : 'home')}
              >
                Home
              </SecretaryNavButton>
              <SecretaryNavButton active={activeSection === 'newReport'} onClick={() => navigate('location')}>New Report</SecretaryNavButton>
              <SecretaryNavButton active={activeSection === 'syncQueue'} onClick={() => navigate('syncQueue')}>Sync Queue</SecretaryNavButton>
            </nav>
          </>
        )}

        {storageMessage && <p className="secretary-storage-message" role="status">{storageMessage}</p>}

        {isLogin && (
          <section className="secretary-login-content">
            <nav className="secretary-languages" aria-label="Language">
              {['English', 'Filipino', 'Bikol'].map((option) => (
                <button
                  type="button"
                  className={language === option ? 'is-selected' : ''}
                  aria-pressed={language === option}
                  onClick={() => setLanguage(option)}
                  key={option}
                >
                  {option}
                </button>
              ))}
            </nav>
            <div className="secretary-login-heading">
              <h1>Secretary sign-in</h1>
              <p>Authorized barangay reporting only.</p>
            </div>
            <form
              className="secretary-card secretary-login-form"
              onSubmit={(event) => {
                event.preventDefault();
                setLoginMessage('Sign-in is a static preview. No account or PIN was verified.');
                navigate('home');
              }}
            >
              <h2>Username + PIN</h2>
              <label>
                Username
                <input
                  autoComplete="username"
                  value={loginUsername}
                  onChange={(event) => setLoginUsername(event.target.value)}
                  placeholder="Enter authorized username"
                />
              </label>
              <label>
                PIN
                <input
                  autoComplete="current-password"
                  type={showPin ? 'text' : 'password'}
                  value={loginPin}
                  onChange={(event) => setLoginPin(event.target.value)}
                />
              </label>
              <button className="secretary-button" type="button" onClick={() => setShowPin((shown) => !shown)}>
                {showPin ? 'Hide PIN' : 'Show PIN'}
              </button>
              <label className="secretary-check-row">
                <input type="checkbox" checked={stayOffline} onChange={(event) => setStayOffline(event.target.checked)} />
                <span>Stay signed in offline on this device</span>
              </label>
              <button className="secretary-button secretary-button-primary" type="submit">Sign in</button>
              {loginMessage && <p className="secretary-inline-message" role="status">{loginMessage}</p>}
            </form>
            <div className="secretary-info-notice">
              Offline-ready sign-in for a previously authorized device.
            </div>
            <p className="secretary-muted">Use only your assigned device. Sign out before handing it to another reporting official.</p>
            <button className="secretary-button" type="button" onClick={() => setLoginMessage('Contact your assigned administrator for account help.')}>
              Account help
            </button>
            <p className="secretary-muted">MDRRMO Magarao · Camarines Sur VHF 142.550 MHz</p>
            <SecretaryPrivacyFooter />
          </section>
        )}

        {isHome && (
          <section className="secretary-page-content">
            <h1>Good morning, Barangay Secretary</h1>
            <div className="secretary-event-card">
              <strong>Typhoon Demo – Day 2</strong>
              <span>Sep 19, 2026 · 10:00 AM · Flood</span>
            </div>
            {loginMessage && <div className="secretary-info-notice" role="status">{loginMessage}</div>}
            {isLowBandwidthHome && (
              <div className="secretary-warning-notice">Offline · Reports remain on this device. No network verification received.</div>
            )}
            {isLowBandwidthHome && <section className="secretary-card secretary-lowband-card">
              <div className="secretary-card-heading">
                <strong>Low-bandwidth mode</strong>
                <button
                  type="button"
                  className={`secretary-toggle${draft.lowBandwidth ? ' is-on' : ''}`}
                  aria-pressed={draft.lowBandwidth}
                  onClick={() => updateDraft({ lowBandwidth: !draft.lowBandwidth })}
                >
                  {draft.lowBandwidth ? 'On' : 'Off'}
                </button>
              </div>
              <p>{draft.lowBandwidth ? 'Photo previews hidden' : 'Photo previews available when online'}</p>
              <p>Attachment metadata stays visible. Report text is still usable.</p>
            </section>}
            <button className="secretary-button secretary-button-primary" type="button" onClick={() => navigate('location')}>
              + New report
            </button>
            <SecretarySyncCounters title="Sync status" />
            <div className="secretary-card-heading secretary-reports-heading">
              <h2>My reports</h2>
              <span className="secretary-count-chip">Failed · 0</span>
            </div>
            <p className="secretary-muted">Demo lifecycle examples · not extra received reports</p>
            <div className="secretary-report-list">
              {demoReports.map((report) => (
                <article className="secretary-card secretary-report-card" key={report.status}>
                  <span className={`secretary-status secretary-status-${report.status.toLowerCase().replaceAll(' ', '-')}`}>
                    {report.status}
                  </span>
                  <strong>Carigsa · Zone 3</strong>
                  <span>Observed Sep 19 · 10:00 AM Updated 12 min ago</span>
                  <span>{report.label}</span>
                  {report.note && <span>{report.note}</span>}
                  <SecretaryLinkButton onClick={() => navigate(report.target)}>{report.action}</SecretaryLinkButton>
                </article>
              ))}
            </div>
            <SecretaryContactFooter />
            <SecretaryPrivacyFooter />
          </section>
        )}

        {isLocation && (
          <section className="secretary-page-content">
            <SecretaryProgress step={1} />
            <h1>Where and when?</h1>
            <p className="secretary-muted secretary-event-line">Typhoon Demo – Day 2 · Sep 19, 2026</p>
            <div className="secretary-info-notice">Observed information only. Use your barangay and zone.</div>
            <section className="secretary-card secretary-form-card">
              <h2>Reporting location</h2>
              <label>
                Barangay · auto-filled
                <input value={draft.barangay} onChange={(event) => updateDraft({ barangay: event.target.value })} />
              </label>
              <span className="secretary-muted">Updated 12 min ago</span>
              <fieldset className="secretary-zone-field">
                <legend>Zone</legend>
                <div className="secretary-zone-grid">
                  {Array.from({ length: 8 }, (_, index) => `Zone ${index + 1}`).map((zone) => (
                    <button
                      type="button"
                      className={draft.zone === zone ? 'is-selected' : ''}
                      aria-pressed={draft.zone === zone}
                      key={zone}
                      onClick={() => updateDraft({ zone })}
                    >
                      {zone}
                    </button>
                  ))}
                </div>
              </fieldset>
            </section>
            <section className="secretary-card secretary-form-card">
              <h2>Observed time</h2>
              <label>
                Time · editable
                <input
                  type="datetime-local"
                  value={draft.observedAt}
                  onChange={(event) => updateDraft({ observedAt: event.target.value })}
                />
              </label>
              <span className="secretary-muted">Sep 19, 2026 · Demo snapshot</span>
            </section>
            <SecretaryStepActions onNext={() => navigate('water')} onBack={() => navigate('home')} />
            <SecretaryPrivacyFooter />
          </section>
        )}

        {isWater && (
          <section className="secretary-page-content">
            <SecretaryProgress step={2} />
            <h1>Water and road access</h1>
            <p className="secretary-muted secretary-event-line">Typhoon Demo – Day 2 · Sep 19, 2026</p>
            <p className="secretary-muted">Carigsa · Zone 3 · Updated 12 min ago</p>
            <p className="secretary-muted">Approximate observed ranges, not exact conversions.</p>
            <fieldset className="secretary-choice-list">
              <legend className="visually-hidden">Observed water level</legend>
              {['No flooding · 0 ft', 'Ankle · under 1 ft', 'Knee · 1–2 ft', 'Waist · 2–3 ft', 'Chest+ · 3 ft+'].map((level) => (
                <label className={`secretary-choice${draft.waterLevel === level ? ' is-selected' : ''}`} key={level}>
                  <input
                    type="radio"
                    name="water-level"
                    checked={draft.waterLevel === level}
                    onChange={() => updateDraft({ waterLevel: level })}
                  />
                  <strong>{level}</strong>
                </label>
              ))}
            </fieldset>
            <section className="secretary-card secretary-road-card">
              <h2>Road passability</h2>
              <p className="secretary-muted">{draft.roadPassability || 'Not entered · select observed access'}</p>
              <fieldset className="secretary-road-options">
                <legend className="visually-hidden">Road passability</legend>
                {['All vehicles', 'Large vehicles only', 'Impassable'].map((option) => (
                  <label className={`secretary-road-option${draft.roadPassability === option ? ' is-selected' : ''}`} key={option}>
                    <input
                      type="radio"
                      name="road-passability"
                      checked={draft.roadPassability === option}
                      onChange={() => updateDraft({ roadPassability: option })}
                    />
                    {option}
                  </label>
                ))}
              </fieldset>
            </section>
            <SecretaryStepActions onNext={() => navigate('counts')} onBack={() => navigate('location')} />
            <SecretaryPrivacyFooter />
          </section>
        )}

        {isCounts && (
          <section className="secretary-page-content">
            <SecretaryProgress step={3} />
            <h1>People and evacuation</h1>
            <p className="secretary-muted secretary-event-line">Typhoon Demo – Day 2 · Sep 19, 2026</p>
            <p className="secretary-muted">Carigsa · Zone 3 · Updated 12 min ago</p>
            <div className="secretary-warning-notice">Draft validation example · not submitted</div>
            <section className="secretary-card secretary-count-card">
              <h2>Local aggregate counts</h2>
              <p className="secretary-muted">Leave unknown counts unentered. Injured and missing are separate fields.</p>
              {[
                ['households', 'Households'],
                ['evacuees', 'Evacuees'],
                ['pwd', 'PWD'],
                ['seniors', 'Senior citizens'],
                ['children', 'Children 0–17'],
                ['pregnant', 'Pregnant/lactating'],
                ['trapped', 'Trapped families'],
                ['injured', 'Injured'],
                ['missing', 'Missing'],
              ].map(([key, label]) => {
                const invalid = key === 'pwd' && countInvalid && showCountError;
                return (
                  <div className="secretary-count-field" key={key}>
                    <label htmlFor={`secretary-count-${key}`}>{label}</label>
                    <div className="secretary-stepper">
                      <button
                        type="button"
                        aria-label={`Decrease ${label}`}
                        onClick={() => updateCount(key, draft.counts[key] === '' ? 0 : Number(draft.counts[key]) - 1)}
                      >
                        −
                      </button>
                      <input
                        id={`secretary-count-${key}`}
                        type="number"
                        min="0"
                        value={draft.counts[key]}
                        placeholder="Not entered"
                        aria-invalid={Boolean(invalid)}
                        onChange={(event) => updateCount(key, event.target.value)}
                      />
                      <button
                        type="button"
                        aria-label={`Increase ${label}`}
                        onClick={() => updateCount(key, Number(draft.counts[key] || 0) + 1)}
                      >
                        +
                      </button>
                    </div>
                    {invalid && <span className="secretary-field-error">PWD cannot exceed total evacuees</span>}
                  </div>
                );
              })}
            </section>
            <label className="secretary-form-label">
              Evacuation center name
              <select value={draft.evacuationCenter} onChange={(event) => updateDraft({ evacuationCenter: event.target.value })}>
                <option value="">Select center · not entered</option>
                <option value="Carigsa Elementary School">Carigsa Elementary School</option>
                <option value="Municipal Evacuation Center">Municipal Evacuation Center</option>
              </select>
            </label>
            <p className="secretary-muted">No center selected. No official center names supplied.</p>
            <SecretaryStepActions
              nextDisabled={Boolean(countInvalid)}
              onNext={() => {
                if (countInvalid) {
                  setShowCountError(true);
                  return;
                }
                navigate('notes');
              }}
              onBack={() => navigate('water')}
            />
            <SecretaryPrivacyFooter />
          </section>
        )}

        {isNotes && (
          <section className="secretary-page-content">
            <SecretaryProgress step={4} />
            <h1>Incident notes</h1>
            <p className="secretary-muted secretary-event-line">Typhoon Demo – Day 2 · Sep 19, 2026</p>
            <p className="secretary-muted">Carigsa · Zone 3 · Updated 12 min ago</p>
            <div className="secretary-danger-notice">Do not write resident names</div>
            <label className="secretary-form-label">
              Short observed notes
              <textarea rows="4" value={draft.notes} onChange={(event) => updateDraft({ notes: event.target.value })} />
            </label>
            <section className="secretary-card secretary-photo-card">
              <h2>Optional photo · no people</h2>
              <div className="secretary-photo-preview" aria-label="Photo preview hidden">
                <span aria-hidden="true">▧</span>
                <span>{draft.lowBandwidth ? 'Preview hidden in low-bandwidth mode' : 'Photo preview · verify no people are identifiable'}</span>
              </div>
              <p>Attachment metadata · {draft.photoName || 'No photo selected'} Demo attachment · upload pending</p>
              <label className="secretary-button secretary-file-button">
                Choose / replace photo
                <input
                  type="file"
                  accept="image/*"
                  onChange={(event) => {
                    const file = event.target.files?.[0];
                    if (file) updateDraft({ photoName: file.name });
                  }}
                />
              </label>
              <p className="secretary-muted">Auto-compressed, location data removed, uploads later on Wi-Fi.</p>
              <p className="secretary-muted">Intended upload workflow · not a processing confirmation.</p>
            </section>
            <section className="secretary-card secretary-bandwidth-card">
              <div className="secretary-card-heading">
                <h2>Low-bandwidth mode</h2>
                <button
                  className={`secretary-toggle${draft.lowBandwidth ? ' is-on' : ''}`}
                  type="button"
                  aria-pressed={draft.lowBandwidth}
                  onClick={() => updateDraft({ lowBandwidth: !draft.lowBandwidth })}
                >
                  {draft.lowBandwidth ? 'On' : 'Off'}
                </button>
              </div>
              <p className="secretary-muted">Photo preview hidden; attachment metadata retained.</p>
            </section>
            <SecretaryStepActions onNext={() => navigate('review')} onBack={() => navigate('counts')} nextLabel="Next review" />
            <SecretaryPrivacyFooter />
          </section>
        )}

        {isReview && (
          <form className="secretary-page-content secretary-review-content" onSubmit={submitReport}>
            <h1>Review your report</h1>
            <p className="secretary-muted">Demo draft · not submitted · all four steps</p>
            <SecretaryReviewCard title="Location and observed time" action="Edit location" onEdit={() => navigate('location')}>
              <p>{draft.barangay} · {draft.zone}</p>
              <p>{formatSecretaryDate(draft.observedAt)}</p>
              <span className="secretary-muted">Updated 12 min ago</span>
            </SecretaryReviewCard>
            <SecretaryReviewCard title="Water and roads" action="Edit water / roads" onEdit={() => navigate('water')}>
              <p>{draft.waterLevel} · approximate</p>
              <p>Road passability: {draft.roadPassability || 'Not entered'}</p>
            </SecretaryReviewCard>
            <SecretaryReviewCard title="Local counts · not municipal totals" action="Edit counts" onEdit={() => navigate('counts')}>
              {[
                ['Households', 'households'],
                ['Evacuees', 'evacuees'],
                ['PWD', 'pwd'],
                ['Senior citizens', 'seniors'],
                ['Children 0–17', 'children'],
                ['Pregnant/lactating', 'pregnant'],
                ['Trapped families', 'trapped'],
                ['Injured', 'injured'],
                ['Missing', 'missing'],
              ].map(([label, key]) => (
                <p key={key}>{label}: {draft.counts[key] || 'Not entered'}</p>
              ))}
              <p>Evacuation center: {draft.evacuationCenter || 'Not entered'}</p>
            </SecretaryReviewCard>
            <SecretaryReviewCard title="Notes and attachment" action="Edit notes" onEdit={() => navigate('notes')}>
              <p>{draft.notes}</p>
              <span className="secretary-muted">{draft.photoName || 'No photo selected'} · Demo · pending upload · Preview hidden</span>
            </SecretaryReviewCard>
            <label className="secretary-check-card">
              <input
                type="checkbox"
                checked={draft.privacyConfirmed}
                onChange={(event) => {
                  updateDraft({ privacyConfirmed: event.target.checked });
                  setPrivacyError(false);
                }}
              />
              <span>I confirm this report contains no resident names or identifying details.</span>
            </label>
            <p className="secretary-muted">Complete road access and confirm privacy before submitting.</p>
            {privacyError && !draft.privacyConfirmed && <p className="secretary-field-error">Confirm that this report contains no resident names.</p>}
            {!draft.roadPassability && <p className="secretary-field-error">Road access must be entered before submitting.</p>}
            <button className="secretary-button secretary-button-primary" type="submit" disabled={!draft.privacyConfirmed || !draft.roadPassability || Boolean(countInvalid)}>
              Submit
            </button>
            <button className="secretary-button" type="button" onClick={saveOffline}>Save offline</button>
            <button className="secretary-button" type="button" onClick={() => navigate('notes')}>Back</button>
            <SecretaryPrivacyFooter />
          </form>
        )}

        {isReceipt && (
          <section className="secretary-page-content secretary-receipt-content">
            <div className="secretary-receipt-icon" aria-hidden="true">↻</div>
            <h1>Queued, will send automatically</h1>
            <p className="secretary-muted">Saved locally; pending network sync.</p>
            <section className="secretary-card secretary-receipt-card">
              <h2>Local receipt · Demo</h2>
              <strong>{draft.queued ? 'FN-MAG-20261109-001' : 'FN-MAG-20260919-001'}</strong>
              <p>{formatSecretaryDate(draft.observedAt)}</p>
              <p>{draft.barangay} · {draft.zone} · Flood</p>
              <span className="secretary-muted">Updated 12 min ago</span>
            </section>
            <div className="secretary-warning-notice">
              Not yet received by the server. Municipal reporting coverage remains 11 of 15.
            </div>
            <SecretarySyncCounters title="Sync status" />
            <button className="secretary-button secretary-button-primary" type="button" onClick={() => navigate('home')}>Return Home</button>
            <button className="secretary-button" type="button" onClick={() => navigate('syncQueue')}>View queue</button>
            <SecretaryPrivacyFooter />
          </section>
        )}

        {isSyncQueue && (
          <section className="secretary-page-content">
            <h1>Offline sync queue</h1>
            <div className="secretary-warning-notice">No connection · Last sync 10:00 AM. Pending items have not reached the server.</div>
            <SecretarySyncCounters title="Queue counters" />
            <section className="secretary-card secretary-queue-card">
              <h2>Saved offline · 1</h2>
              <span className="secretary-status secretary-status-draft">Saved on device</span>
              <strong>FN-MAG-20260919-001</strong>
              <p>{draft.barangay} · {draft.zone} · {draft.waterLevel.split(' · ')[0]}</p>
              <span className="secretary-muted">Observed Sep 19 · 10:00 AM Updated 12 min ago · Demo</span>
            </section>
            <section className="secretary-card secretary-queue-card">
              <h2>Pending sync · 1</h2>
              <span className="secretary-status secretary-status-queued-offline">Queued offline</span>
              <strong>FN-MAG-20260919-001</strong>
              <p>Same saved report · awaiting network</p>
              <span className="secretary-muted">{draft.barangay} · {draft.zone} · Updated 12 min ago</span>
              <button
                className="secretary-button"
                type="button"
                onClick={() => setSyncMessage('Retry queued. No connection is available; the report remains saved on this device.')}
              >
                Retry
              </button>
              {syncMessage && <p className="secretary-inline-message" role="status">{syncMessage}</p>}
            </section>
            <section className="secretary-card">
              <h2>Failed · 0</h2>
              <p>No failed items. No failure retry required.</p>
            </section>
            <section className="secretary-card">
              <h2>Synced · 46</h2>
              <p className="secretary-muted">All synced records, not the barangay count for this event.</p>
            </section>
            <div className="secretary-info-notice">Stored safely on this device for 72 hours</div>
            <p className="secretary-muted">Intended secure local handling requirement. This static view does not confirm storage protection or expiry.</p>
            <SecretaryPrivacyFooter />
          </section>
        )}
      </main>
    </div>
  );
}

function getSecretaryTitle(route) {
  if (route === secretaryRoutes.login) return 'Secretary sign-in';
  if (route === secretaryRoutes.syncQueue) return 'Offline sync queue';
  if (route === secretaryRoutes.home || route === secretaryRoutes.offlineHome) return 'Secretary home';
  if (route === secretaryRoutes.location) return 'Report location';
  if (route === secretaryRoutes.water) return 'Water and roads';
  if (route === secretaryRoutes.counts) return 'People and evacuation';
  if (route === secretaryRoutes.notes) return 'Incident notes';
  if (route === secretaryRoutes.review) return 'Review report';
  if (route === secretaryRoutes.receipt) return 'Submission receipt';
  return 'Secretary report';
}

function formatSecretaryDate(value) {
  if (!value) return 'Time not entered';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Time not entered';
  return date.toLocaleString([], { dateStyle: 'medium', timeStyle: 'short' });
}

function SecretaryNavButton({ active, children, onClick }) {
  return (
    <button className={active ? 'is-active' : ''} type="button" aria-current={active ? 'page' : undefined} onClick={onClick}>
      {children}
    </button>
  );
}

function SecretaryProgress({ step }) {
  const headings = {
    1: 'Step 1 of 4 · Flood',
    2: 'Step 2 of 4 · Flood',
    3: 'Step 3 of 4 · Flood',
    4: 'Step 4 of 4 · Flood',
  };
  return (
    <div className="secretary-progress">
      <strong>{headings[step]}</strong>
      <div aria-label={`${step} of 4 steps complete`}>
        {[1, 2, 3, 4].map((part) => <span className={part <= step ? 'is-complete' : ''} key={part} />)}
      </div>
    </div>
  );
}

function SecretaryStepActions({ onNext, onBack, nextLabel = 'Next', nextDisabled = false }) {
  return (
    <div className="secretary-step-actions">
      <button className="secretary-button secretary-button-primary" type="button" onClick={onNext} disabled={nextDisabled}>{nextLabel}</button>
      <button className="secretary-button" type="button" onClick={onBack}>Back</button>
    </div>
  );
}

function SecretaryLinkButton({ onClick, children }) {
  return <button className="secretary-button" type="button" onClick={onClick}>{children}</button>;
}

function SecretarySyncCounters({ title }) {
  return (
    <section className="secretary-card secretary-sync-card">
      <h2>{title}</h2>
      <div className="secretary-sync-grid">
        {[
          ['1', 'Saved offline'],
          ['1', 'Pending sync'],
          ['0', 'Failed'],
          ['46', 'Synced'],
        ].map(([count, label]) => (
          <div className="secretary-sync-counter" key={label}>
            <strong>{count}</strong>
            <span>{label}</span>
          </div>
        ))}
      </div>
      <p className="secretary-muted">Saved and pending are the same report. 46 synced includes all synced records.</p>
    </section>
  );
}

function SecretaryReviewCard({ title, action, onEdit, children }) {
  return (
    <section className="secretary-card secretary-review-card">
      <h2>{title}</h2>
      <div className="secretary-review-copy">{children}</div>
      <button className="secretary-button" type="button" onClick={onEdit}>{action}</button>
    </section>
  );
}

function SecretaryContactFooter() {
  return <p className="secretary-contact-footer">VHF 142.550 MHz · Ambulance Hotline 0963-258-1103</p>;
}

function SecretaryPrivacyFooter() {
  return <p className="secretary-privacy-footer">RA 10173 · Aggregate counts only. No resident names.</p>;
}

export default SecretaryApp;
