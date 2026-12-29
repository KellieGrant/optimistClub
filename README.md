# Arnprior Optimist Club — Website

A custom, responsive website developed for the Arnprior Optimist Club. The website provides a central location for community members to learn about the club, discover upcoming events and fundraisers, and explore opportunities to volunteer, donate, and become members.

## Project Objectives

- Establish a modern, professional online presence for the Arnprior Optimist Club.
- Provide a consistent and accessible experience across desktop, tablet, and mobile devices.
- Simplify access to information about the club and its community initiatives.
- Integrate Google Calendar to reduce ongoing website maintenance.
- Maintain a lightweight, organized, and easily maintainable codebase.

## Technologies

- **HTML5** — Semantic page structure and content.
- **CSS3** — Responsive layouts, reusable components, and visual styling.
- **JavaScript (ES6+)** — Navigation, dynamic content, and API integration.
- **Google Calendar API v3** — Retrieval of upcoming community events.
- **Open Web Calendar** — Embedded interactive calendar.
- **Figma** — Website design and prototyping.
- **Git and GitHub** — Version control and collaboration.

The website is built using vanilla HTML, CSS, and JavaScript without additional front-end frameworks or build dependencies.

## Website Pages

| Page            | Purpose                                                                    |
| --------------- | -------------------------------------------------------------------------- |
| Home            | Club introduction, upcoming events, community impact, and calls to action. |
| About Us        | Club history, mission, and executive members.                              |
| Our Fundraisers | Information about annual fundraisers and community initiatives.            |
| Events          | Interactive calendar of upcoming club events.                              |
| Contact         | General inquiries and club contact information.                            |
| Donate          | Information about supporting the club financially.                         |
| Get Involved    | Volunteer, sponsorship, and membership opportunities.                      |

## Project Structure

```text
optimistClub/
├── assets/
│   └── images/
├── css/
│   ├── style.css
│   ├── home.css
│   ├── about.css
│   ├── fundraisers.css
│   ├── events.css
│   ├── contact.css
│   ├── donate.css
│   └── get-involved.css
├── js/
│   ├── main.js
│   ├── events.js
│   ├── events-config.js
│   └── events-config.example.js
├── pages/
│   ├── about.html
│   ├── fundraisers.html
│   ├── events.html
│   ├── contact.html
│   ├── donate.html
│   └── get-involved.html
├── .gitignore
├── index.html
└── README.md
```

`events-config.js` is a local configuration file and is intentionally excluded from version control.

## Getting Started

### Prerequisites

- A modern web browser.
- A code editor, preferably Visual Studio Code.
- Git.
- A local development server, such as the VS Code Live Server extension.
- A Google Calendar API key for dynamic event functionality.

### Local Development

1. Clone the repository to your local machine.
2. Open the project folder in Visual Studio Code.
3. Configure the Google Calendar API as described below.
4. Launch `index.html` using Live Server.
5. Open the website in your browser.

No package installation or build process is required.

The website uses root-relative asset paths and should be served from the project root rather than opened directly from the file system.

## Google Calendar Integration

The website uses Google Calendar as the primary source of event information. This allows club members to manage upcoming events through Google Calendar without directly modifying the website's source code.

### Homepage Event Cards

The homepage automatically retrieves and displays up to three upcoming events using the Google Calendar API.

The integration supports:

- Automatic retrieval of upcoming events.
- Chronological event ordering.
- Single-day and multi-day all-day events.
- Timed events.
- Event locations when provided.
- Automatic event image matching.
- Default images for unrecognized events.
- Dynamic visibility based on the number of available events.
- Loading, empty, and API error states.

Event dates and times are formatted using Canadian English conventions, with timed events displayed in the `America/Toronto` time zone.

### Event Images

Event images are assigned through the `eventImages` mapping in `js/events.js`.

Event names are normalized to lowercase and trimmed before being matched against the mapping.

Events without a matching image use a default placeholder image.

Additional event images can be configured by updating the mapping as required.

### API Configuration

To configure the Google Calendar integration:

1. Create or select a project in Google Cloud Console.
2. Enable the Google Calendar API.
3. Create an API key.
4. Restrict the API key to the Google Calendar API.
5. Configure appropriate website restrictions.
6. Copy `js/events-config.example.js` to `js/events-config.js`.
7. Replace the placeholder with your API key.

```javascript
const apiKey = 'YOUR_API_KEY_HERE';
```

For local development using Live Server, authorize the following website addresses:

```text
http://127.0.0.1:5500/*
http://localhost:5500/*
```

Update the `calendarId` constant in `js/events.js` to reference the appropriate public Google Calendar.

### API Key Security

The `events-config.js` file is excluded from Git using `.gitignore` to prevent API credentials from being committed to the repository.

Because the website uses client-side JavaScript, the API key remains visible to users through browser developer tools. API restrictions and authorized website restrictions are therefore essential.

Production and staging domains must be authorized before deployment. Separate development and production API keys are recommended.

Never commit actual API credentials to the repository.

### Events Page Calendar

The Events page uses an embedded calendar provided by Open Web Calendar.

The embedded calendar provides visitors with a broader view of upcoming club events and uses a public calendar feed as its data source.

The homepage event cards and embedded calendar should reference the same Google Calendar in production.

## Design System

The website follows a consistent visual design system based on the Arnprior Optimist Club's branding.

### Colour Palette

| Colour       | Hex       |
| ------------ | --------- |
| Primary Blue | `#17468f` |
| Dark Blue    | `#102b51` |
| Gold         | `#8e744a` |
| Khaki        | `#f2e7bb` |
| Cream        | `#faf8f1` |
| White        | `#ffffff` |

### Typography

The website uses **Inter** as its primary typeface, with regular, semibold, and bold font weights.

### Layout and Styling

- Maximum standard content width of 1250px.
- Consistent 12px border radius.
- Reusable button styles.
- Shared section spacing.
- Responsive Flexbox and CSS Grid layouts.
- Global CSS variables for core design values.
- Page-specific stylesheets for individual layouts.

### Responsive Breakpoints

| Breakpoint | Purpose                                    |
| ---------- | ------------------------------------------ |
| 1200px     | Responsive navigation transition.          |
| 992px      | Tablet layouts and content reorganization. |
| 768px      | Additional page-specific adjustments.      |
| 576px      | Mobile layouts, typography, and spacing.   |

## Code Organization

### CSS

The global stylesheet, `css/style.css`, contains shared styles, including:

- CSS variables and resets.
- Typography.
- Layout utilities.
- Buttons.
- Navigation.
- Footer.
- Shared form styling.
- Global responsive rules.

Individual page stylesheets contain styles specific to their respective pages.

### JavaScript

| File                       | Responsibility                                                       |
| -------------------------- | -------------------------------------------------------------------- |
| `main.js`                  | Shared website functionality and responsive navigation.              |
| `events.js`                | Google Calendar requests, event formatting, and dynamic event cards. |
| `events-config.js`         | Local API configuration.                                             |
| `events-config.example.js` | Example configuration for developers.                                |

## Accessibility

Accessibility considerations incorporated into the website include:

- Semantic HTML elements.
- Descriptive image alternative text where appropriate.
- Accessible navigation controls.
- Keyboard navigation support.
- Visible focus indicators.
- Form labels.
- Reduced-motion preferences.
- Accessible status messages for dynamic event content.

Additional accessibility and cross-browser testing will be completed before production deployment.

## Version Control

Git is used to track development progress and maintain the project history.

Commit messages follow a consistent, descriptive convention:

- `feat:` — New features or functionality.
- `fix:` — Bug fixes.
- `refactor:` — Code restructuring without functional changes.
- `style:` — Visual or formatting changes.
- `docs:` — Documentation updates.
- `chore:` — General maintenance and configuration.

## Development Status

The website is currently under active development.

### Completed

- [x] Desktop and mobile design prototypes.
- [x] Design approval.
- [x] Global styling and reusable components.
- [x] Responsive navigation.
- [x] Homepage layout.
- [x] About Us page.
- [x] Fundraisers page.
- [x] Events page.
- [x] Contact page layout.
- [x] Donate page layout.
- [x] Get Involved page layout.
- [x] Embedded Google Calendar.
- [x] Dynamic homepage event cards.
- [x] Google Calendar API configuration.

### Remaining

- [ ] Contact form submission functionality.
- [ ] Final navigation and internal link review.
- [ ] Mobile footer refinement.
- [ ] Mobile calendar optimization.
- [ ] Cross-browser and device testing.
- [ ] Accessibility review.
- [ ] Staging deployment.
- [ ] Stakeholder review and feedback.
- [ ] Final content and photography updates.
- [ ] Production Google Calendar configuration.
- [ ] Confirmation of donation information.
- [ ] Final production deployment.

## Deployment

Hosting and production deployment details will be documented once finalized.

The deployment environment must include a valid `events-config.js` configuration file and an API key authorized for the deployed website's domain.

## Ongoing Maintenance

Routine event updates should be managed through Google Calendar wherever possible.

Changes to static website content, executive member information, photography, fundraiser descriptions, and design elements require updates to the corresponding source files.

## Project Credits

Developed for the Arnprior Optimist Club as a volunteer website development project.
