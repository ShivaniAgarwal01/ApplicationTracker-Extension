let jobTrackerPromptShownForUrl = null;
let currentJobInfo = null;

const DEBUG = false;

// Debug: confirm content script is loaded
if (DEBUG) {
  console.log('Job Application Tracker content script loaded on:', window.location.href);
}

let lastDetectionKey = null;
let detectScheduled = false;
let detectTimerId = null;

// Detect job info from different websites
function getJobInfo() {
  const jobInfo = {
    company: '',
    position: '',
    location: '',
    jobUrl: window.location.href,
    salary: '',
    source: detectSource()
  };

  // LinkedIn Detection
  if (window.location.hostname.includes('linkedin.com')) {
    jobInfo.source = 'LinkedIn';
    jobInfo.company = getLinkedInCompany();
    jobInfo.position = getLinkedInPosition();
    jobInfo.location = getLinkedInLocation();
    jobInfo.salary = getLinkedInSalary();

    // Fallback for real job view pages only
    if (
      !jobInfo.position &&
      document.title &&
      window.location.pathname.includes('/jobs/view/')
    ) {
      jobInfo.position = document.title.replace('| LinkedIn', '').trim();
    }
  }

  // Indeed Detection
  if (window.location.hostname.includes('indeed.com')) {
    jobInfo.source = 'Indeed';
    jobInfo.company = getIndeedCompany();
    jobInfo.position = getIndeedPosition();
    jobInfo.location = getIndeedLocation();
    jobInfo.salary = getIndeedSalary();
  }

  // Generic fallback
  if (!jobInfo.company) {
    jobInfo.company = document.querySelector('[itemprop="hiringOrganization"]')?.textContent?.trim() ||
                     document.querySelector('.company-name')?.textContent?.trim() || '';
  }

  if (!jobInfo.position) {
    jobInfo.position = document.querySelector('[itemprop="title"]')?.textContent?.trim() ||
                      document.querySelector('h1')?.textContent?.trim() || '';
  }

  if (!jobInfo.location) {
    jobInfo.location = document.querySelector('[itemprop="jobLocation"]')?.textContent?.trim() || '';
  }

  return jobInfo;
}

function detectSource() {
  if (window.location.hostname.includes('linkedin.com')) return 'LinkedIn';
  if (window.location.hostname.includes('indeed.com')) return 'Indeed';
  return 'Other';
}

function getLinkedInCompany() {
  // New unified job details header
  const selectors = [
    '.job-details-jobs-unified-top-card__company-name a',
    '.job-details-jobs-unified-top-card__company-name',
    '.job-details-jobs-unified-top-card__company-name--link',
    '.topcard__flavor--black-link',
    '.topcard__org-name-link',
    '[data-company-name]',
    '.topcard__company-name',
    '.job-details-jobs-unified-top-card__primary-description',
  ];

  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (el && el.textContent.trim()) return el.textContent.trim();
  }

  return '';
}

function getLinkedInPosition() {
  const selectors = [
    '.job-details-jobs-unified-top-card__job-title',
    '.job-details-jobs-unified-top-card__job-title h1',
    'h1.top-card-layout__title',
    '[data-job-title]',
    '.topcard__title',
  ];

  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (el && el.textContent.trim()) return el.textContent.trim();
  }

  return '';
}

function getLinkedInLocation() {
  const selectors = [
    '.job-details-jobs-unified-top-card__bullet',
    '[data-job-details-location]',
    '.topcard__flavor--bullet',
    '.topcard__location',
  ];

  for (const sel of selectors) {
    const el = document.querySelector(sel);
    if (el && el.textContent.trim()) return el.textContent.trim();
  }

  return '';
}

function getLinkedInSalary() {
  return document.querySelector('[data-job-details-salary]')?.textContent?.trim() || '';
}

function getIndeedCompany() {
  return document.querySelector('[data-company-name]')?.textContent?.trim() ||
         document.querySelector('.css-1khzn64')?.textContent?.trim() ||
         document.querySelector('.jobsearch-CompanyNameWithoutHeaderLink')?.textContent?.trim() || '';
}

function getIndeedPosition() {
  return document.querySelector('.jobsearch-JobInfoHeader-heading h1')?.textContent?.trim() ||
         document.querySelector('h1')?.textContent?.trim() ||
         document.querySelector('.jobsearch-JobTitle')?.textContent?.trim() || '';
}

function getIndeedLocation() {
  return document.querySelector('[data-testid="jobsearch-JobInfoHeader-location"]')?.textContent?.trim() ||
         document.querySelector('.jobsearch-InlineKeyValue')?.textContent?.trim() ||
         document.querySelector('[data-testid="text"]')?.textContent?.trim() || '';
}

function getIndeedSalary() {
  return document.querySelector('[aria-label*="salary"]')?.textContent?.trim() ||
         document.querySelector('.js-match')?.textContent?.trim() ||
         document.querySelector('.metadata')?.textContent?.trim() || '';
}

// Create or update an in-page prompt asking to track the job
function showJobTrackPrompt(jobInfo) {
  // Remember latest job info globally so handlers always use fresh data
  currentJobInfo = jobInfo;
  const currentUrl = jobInfo.jobUrl;

  // Track last URL we showed a prompt for (used only to avoid duplicate work)
  jobTrackerPromptShownForUrl = currentUrl;

  let container = document.getElementById('job-application-tracker-prompt');

  // If no prompt yet, create it
  if (!container) {
    container = document.createElement('div');
    container.id = 'job-application-tracker-prompt';
    container.style.position = 'fixed';
    container.style.bottom = '20px';
    container.style.right = '20px';
    container.style.zIndex = '2147483647';
    container.style.background = '#ffffff';
    container.style.border = '1px solid #ddd';
    container.style.borderRadius = '8px';
    container.style.boxShadow = '0 4px 12px rgba(0,0,0,0.15)';
    container.style.padding = '16px';
    container.style.fontFamily = 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';
    container.style.maxWidth = '300px';
    container.style.fontSize = '13px';

    container.innerHTML = `
      <div style="font-weight:600; margin-bottom:6px; color:#333;">
        Track this job in Application Tracker?
      </div>
      <div id="job-tracker-summary" style="margin-bottom:8px; color:#555;">
        <div id="job-tracker-title"><strong></strong></div>
        <div id="job-tracker-company"></div>
        <div id="job-tracker-location" style="font-size:12px; color:#777;"></div>
      </div>
      <div style="margin-bottom:8px; color:#555;">
        Have you applied for this job?
      </div>
      <div style="display:flex; gap:8px; margin-top:8px;">
        <button id="job-tracker-save-btn" style="flex:1; padding:6px 8px; border:none; border-radius:4px; background:#0073b1; color:#fff; font-weight:600; cursor:pointer;">
          Yes, save
        </button>
        <button id="job-tracker-dismiss-btn" style="flex:1; padding:6px 8px; border:1px solid #ccc; border-radius:4px; background:#f5f5f5; color:#333; cursor:pointer;">
          Not now
        </button>
      </div>
      <div id="job-tracker-status" style="margin-top:8px; font-size:12px; color:#555; display:none;"></div>
    `;

    document.body.appendChild(container);

    const dismissBtn = container.querySelector('#job-tracker-dismiss-btn');
    dismissBtn.addEventListener('click', () => {
      container.remove();
    });

    const saveBtn = container.querySelector('#job-tracker-save-btn');
    const statusEl = container.querySelector('#job-tracker-status');

    // Attach a single click handler that always uses latest currentJobInfo
    saveBtn.addEventListener('click', () => {
      if (!currentJobInfo) return;

      statusEl.style.display = 'block';

      // Guard against empty required fields
      if (!currentJobInfo.company || !currentJobInfo.position) {
        statusEl.textContent =
          'Could not detect company or position. Please open the full job detail page or use the extension popup to save this job.';
        return;
      }

      statusEl.textContent = 'Saving application...';

      // Protect against "Extension context invalidated" on SPA navigations/reloads
      try {
        // Check if chrome.runtime is available (may throw if context invalidated)
        let runtimeAvailable = false;
        try {
          runtimeAvailable = chrome.runtime && chrome.runtime.id;
        } catch (e) {
          runtimeAvailable = false;
        }

        if (!runtimeAvailable) {
          statusEl.textContent =
            'Extension was reloaded. Please refresh this page and try again.';
          return;
        }

        chrome.runtime.sendMessage(
          {
            action: 'saveApplication',
            data: {
              company: currentJobInfo.company,
              position: currentJobInfo.position,
              location: currentJobInfo.location,
              jobUrl: currentJobInfo.jobUrl,
              salary: currentJobInfo.salary,
              source: currentJobInfo.source,
              // notes/status can be updated later from dashboard
            },
          },
          (response) => {
            if (!response) {
              statusEl.textContent = 'Could not reach extension background.';
              return;
            }

            if (response.success) {
              statusEl.textContent = '✅ Application saved to Application Tracker.';
              setTimeout(() => {
                container.remove();
              }, 2000);
            } else {
              statusEl.textContent =
                response.error ||
                'Failed to save. Open the extension popup and make sure you are logged in.';
            }
          }
        );
      } catch (e) {
        statusEl.textContent =
          'Extension was reloaded or disabled. Please refresh this page and try again.';
        console.error('Error sending saveApplication message:', e);
      }
    });
  }

  // Update the prompt contents to reflect the latest job (for SPA navigation)
  const titleEl = container.querySelector('#job-tracker-title strong');
  const companyEl = container.querySelector('#job-tracker-company');
  const locationEl = container.querySelector('#job-tracker-location');
  const statusEl = container.querySelector('#job-tracker-status');

  if (statusEl) {
    statusEl.style.display = 'none';
    statusEl.textContent = '';
  }

  if (titleEl) {
    titleEl.textContent = currentJobInfo.position || 'Job';
  }
  if (companyEl) {
    companyEl.textContent = currentJobInfo.company || '';
  }
  if (locationEl) {
    locationEl.textContent = currentJobInfo.location || '';
  }
}

// Listen for messages from popup
try {
  chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.action === 'getJobInfo') {
      sendResponse({ jobInfo: getJobInfo() });
    }
  });
} catch (e) {
  console.warn('Could not set up message listener (extension context invalidated):', e);
}

function handleJobDetection() {
  const jobInfo = getJobInfo();

  const detectionKey = `${jobInfo.jobUrl}::${jobInfo.company}::${jobInfo.position}::${jobInfo.location}`;
  if (detectionKey === lastDetectionKey) return;
  lastDetectionKey = detectionKey;

  if (DEBUG) {
    console.log('Job info detected attempt:', jobInfo);
  }

  if (jobInfo.company || jobInfo.position) {
    if (DEBUG) {
      console.log('✅ Job detected:', jobInfo);
    }
    // Show or update in-page prompt to automatically save
    showJobTrackPrompt(jobInfo);
  }
}

function setupJobDetection() {
  // Run once immediately
  handleJobDetection();

  // And watch for DOM updates (LinkedIn is a SPA)
  if (document.body) {
    const observer = new MutationObserver(() => {
      // Throttle expensive DOM scans on large pages
      if (detectScheduled) return;
      detectScheduled = true;

      if (detectTimerId) clearTimeout(detectTimerId);
      detectTimerId = setTimeout(() => {
        detectScheduled = false;
        handleJobDetection();
      }, 400);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: false
    });
  }
}

// Ensure setup runs whether DOMContentLoaded already fired or not
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', setupJobDetection);
} else {
  setupJobDetection();
}

