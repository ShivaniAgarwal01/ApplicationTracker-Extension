const API_URL = 'http://localhost:5000/api';

// Background service worker
chrome.runtime.onInstalled.addListener(() => {
  console.log('Job Application Tracker installed');
});

// Listen for messages from content script or popup
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'saveApplication') {
    // Save application to backend using stored token
    chrome.storage.local.get('token', async (result) => {
      const token = result.token;

      if (!token) {
        sendResponse({
          success: false,
          error: 'Not authenticated. Please log in from the extension popup.',
        });
        return;
      }

      try {
        const response = await fetch(`${API_URL}/applications`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(request.data),
        });

        const data = await response.json();

        if (response.ok) {
          console.log('Application saved from background:', data);
          sendResponse({ success: true, data });
        } else {
          sendResponse({
            success: false,
            error: data.error || 'Failed to save application',
          });
        }
      } catch (error) {
        console.error('Error saving application from background:', error);
        sendResponse({
          success: false,
          error: 'Connection error. Make sure backend is running.',
        });
      }
    });

    // Keep the message channel open for async response
    return true;
  }
});

