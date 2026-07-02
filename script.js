// Get references to the form fields and display elements.
const form = document.getElementById("urlForm");
const baseUrlInput = document.getElementById("baseUrl");
const sourceInput = document.getElementById("utmSource");
const mediumInput = document.getElementById("utmMedium");
const campaignInput = document.getElementById("utmCampaign");
const termInput = document.getElementById("utmTerm");
const contentInput = document.getElementById("utmContent");

const generatedUrlLink = document.getElementById("generatedUrl");
const emptyState = document.getElementById("emptyState");
const copyButton = document.getElementById("copyButton");
const copyMessage = document.getElementById("copyMessage");
const warningsArea = document.getElementById("warningsArea");
const warningsList = document.getElementById("warningsList");

// Error message elements are kept together so they are easy to clear.
const errors = {
  baseUrl: document.getElementById("baseUrlError"),
  source: document.getElementById("utmSourceError"),
  medium: document.getElementById("utmMediumError"),
  campaign: document.getElementById("utmCampaignError")
};

let latestGeneratedUrl = "";

form.addEventListener("submit", function (event) {
  // Prevent the browser from refreshing the page when the form is submitted.
  event.preventDefault();

  clearMessages();

  const formValues = getFormValues();
  const isValid = validateForm(formValues);

  // Standards warnings are shown separately and do not change isValid.
  const warnings = getStandardsWarnings(formValues);
  showWarnings(warnings);

  if (!isValid) {
    resetGeneratedUrl();
    return;
  }

  latestGeneratedUrl = buildCampaignUrl(formValues);
  showGeneratedUrl(latestGeneratedUrl);
});

copyButton.addEventListener("click", async function () {
  if (!latestGeneratedUrl) {
    return;
  }

  try {
    // The Clipboard API copies text without requiring the user to select it.
    await navigator.clipboard.writeText(latestGeneratedUrl);
    copyMessage.textContent = "URL copied to clipboard.";
  } catch (error) {
    copyMessage.textContent = "Copy failed. Please select and copy the URL manually.";
  }
});

function getFormValues() {
  // trim() removes accidental spaces from the beginning and end of each value.
  return {
    baseUrl: baseUrlInput.value.trim(),
    source: sourceInput.value.trim(),
    medium: mediumInput.value.trim(),
    campaign: campaignInput.value.trim(),
    term: termInput.value.trim(),
    content: contentInput.value.trim()
  };
}

function validateForm(values) {
  let isValid = true;

  if (!values.baseUrl) {
    errors.baseUrl.textContent = "Base URL is required.";
    isValid = false;
  } else if (!startsWithHttp(values.baseUrl)) {
    errors.baseUrl.textContent = "Base URL must start with http:// or https://.";
    isValid = false;
  } else if (!isCompleteUrl(values.baseUrl)) {
    errors.baseUrl.textContent = "Base URL must be a complete valid URL.";
    isValid = false;
  }

  if (!values.source) {
    errors.source.textContent = "utm_source is required.";
    isValid = false;
  }

  if (!values.medium) {
    errors.medium.textContent = "utm_medium is required.";
    isValid = false;
  }

  if (!values.campaign) {
    errors.campaign.textContent = "utm_campaign is required.";
    isValid = false;
  }

  return isValid;
}

function getStandardsWarnings(values) {
  const warnings = [];
  const commonMediums = [
    "cpc",
    "email",
    "social",
    "display",
    "referral",
    "affiliate",
    "organic"
  ];

  // Check only UTM values, not the Base URL, for naming consistency.
  const utmValues = [
    values.source,
    values.medium,
    values.campaign,
    values.term,
    values.content
  ];

  // some() returns true when at least one UTM value matches the condition.
  const containsUppercase = utmValues.some(function (value) {
    return /[A-Z]/.test(value);
  });

  const containsSpaces = utmValues.some(function (value) {
    return /\s/.test(value);
  });

  if (containsUppercase) {
    warnings.push("Consider using lowercase values for consistent reporting.");
  }

  if (containsSpaces) {
    warnings.push("Consider replacing spaces with underscores or hyphens.");
  }

  if (values.campaign.length > 50) {
    warnings.push("Campaign name is long and may be harder to manage in reports.");
  }

  // Convert the entered medium to lowercase only for comparison. The generated
  // URL still uses the user's original value without changing it.
  if (values.medium && !commonMediums.includes(values.medium.toLowerCase())) {
    warnings.push("Medium is not one of the common standard values.");
  }

  return warnings;
}

function showWarnings(warnings) {
  // Clear warning items from the previous form submission.
  warningsList.textContent = "";

  if (warnings.length === 0) {
    warningsArea.hidden = true;
    return;
  }

  // Create one list item for each warning so multiple issues are easy to scan.
  warnings.forEach(function (warning) {
    const listItem = document.createElement("li");
    listItem.textContent = warning;
    warningsList.appendChild(listItem);
  });

  warningsArea.hidden = false;
}

function startsWithHttp(url) {
  return url.startsWith("http://") || url.startsWith("https://");
}

function isCompleteUrl(url) {
  try {
    // The URL constructor checks whether the string can be parsed as a real URL.
    new URL(url);
    return true;
  } catch (error) {
    return false;
  }
}

function buildCampaignUrl(values) {
  const url = new URL(values.baseUrl);

  // URLSearchParams handles encoding values like spaces, ampersands, and symbols.
  url.searchParams.set("utm_source", values.source);
  url.searchParams.set("utm_medium", values.medium);
  url.searchParams.set("utm_campaign", values.campaign);

  // Optional parameters are only added when the user enters a value.
  if (values.term) {
    url.searchParams.set("utm_term", values.term);
  }

  if (values.content) {
    url.searchParams.set("utm_content", values.content);
  }

  return url.toString();
}

function showGeneratedUrl(url) {
  emptyState.style.display = "none";
  generatedUrlLink.style.display = "block";
  generatedUrlLink.textContent = url;
  generatedUrlLink.href = url;
  copyButton.disabled = false;
}

function resetGeneratedUrl() {
  latestGeneratedUrl = "";
  emptyState.style.display = "block";
  generatedUrlLink.style.display = "none";
  generatedUrlLink.textContent = "";
  generatedUrlLink.removeAttribute("href");
  copyButton.disabled = true;
}

function clearMessages() {
  errors.baseUrl.textContent = "";
  errors.source.textContent = "";
  errors.medium.textContent = "";
  errors.campaign.textContent = "";
  copyMessage.textContent = "";
}
