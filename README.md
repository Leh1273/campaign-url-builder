# Campaign URL Builder and Validator

A beginner-friendly single-page tool for creating properly encoded campaign URLs with UTM tracking parameters.

## What the project does

The tool accepts a Base URL and campaign tracking values, validates the required fields, and generates a complete URL containing encoded UTM parameters. The generated URL can be opened or copied to the clipboard.

Required campaign fields:

- `utm_source`
- `utm_medium`
- `utm_campaign`

Optional campaign fields:

- `utm_term`
- `utm_content`

## Partner implementation standards check

The tool also checks common partner tracking standards. These checks produce advisory warnings without blocking URL generation.

Warnings appear when:

- A UTM value contains uppercase letters.
- A UTM value contains spaces.
- `utm_campaign` is longer than 50 characters.
- `utm_medium` is not `cpc`, `email`, `social`, `display`, `referral`, `affiliate`, or `organic`.

This distinction is intentional: validation errors identify links that cannot be generated safely, while warnings identify naming choices that may cause inconsistent reporting or partner implementation issues.

## Why it is useful

UTM parameters help analytics platforms attribute visits and conversions to campaigns. Building links with a consistent naming standard reduces reporting fragmentation and makes links from partners easier to review and troubleshoot.

## Technologies used

- HTML5
- CSS3
- Vanilla JavaScript
- Browser `URL`, `URLSearchParams`, and Clipboard APIs

No frameworks, packages, build tools, or external libraries are required.

## Run locally

1. Download or clone the project files.
2. Keep `index.html`, `styles.css`, and `script.js` in the same directory.
3. Open `index.html` in a web browser.

Clipboard access may depend on browser security settings. If copying is blocked, the generated URL can still be selected and copied manually.

## Future improvements

- Offer an optional button to normalize UTM values automatically.
- Allow organizations to configure their own approved medium values.
- Add saved campaign naming templates.
- Add tests for validation and standards-warning rules.
- Export generated URLs to CSV.
