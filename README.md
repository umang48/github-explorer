# GitHub Profile Explorer

A modern, professional React dashboard to visualize GitHub user statistics, repositories, and language usage.

## Features

- 🔍 **Search GitHub Users** - Find any GitHub user by username
- 👤 **Profile Information** - View detailed user profile with avatar, bio, location, and stats
- 📊 **Language Distribution** - Interactive pie chart showing programming language usage
- 📚 **Repository List** - Paginated list of user repositories with details
- ⭐ **Repository Stats** - Stars, forks, watchers, and topics for each repo
- 🚦 **Rate Limit Monitoring** - Visual warnings when approaching API limits
- 📱 **Responsive Design** - Works seamlessly on desktop and mobile devices

## Tech Stack

- **React 19** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Data visualization library for charts
- **Axios** - HTTP client for API requests
- **Lucide React** - Beautiful icon library
- **GitHub REST API** - Official GitHub API

## Getting Started

### Prerequisites

- Node.js 16+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Usage

1. Enter a GitHub username in the search bar
2. Press Enter or click the search button
3. View the user's profile, repositories, and language statistics
4. Navigate through repositories using pagination
5. Click on repository names to visit them on GitHub

## API Rate Limits

The GitHub API has rate limits:
- **Unauthenticated requests**: 60 requests per hour
- **Authenticated requests**: 5,000 requests per hour

The app displays a warning banner when you're running low on API requests.

To increase your rate limit, you can add a GitHub personal access token:

1. Create a token at https://github.com/settings/tokens
2. Modify `src/services/githubApi.js` to include your token:

```javascript
const githubApi = axios.create({
  baseURL: GITHUB_API_BASE,
  headers: {
    'Accept': 'application/vnd.github.v3+json',
    'Authorization': 'token YOUR_GITHUB_TOKEN'
  },
});
```

## Project Structure

```
src/
├── components/
│   ├── ErrorMessage.jsx       # Error display component
│   ├── LanguageChart.jsx      # Pie chart for language stats
│   ├── LoadingSpinner.jsx     # Loading indicator
│   ├── Pagination.jsx         # Repository pagination
│   ├── ProfileCard.jsx        # User profile display
│   ├── RateLimitBanner.jsx    # API rate limit warning
│   ├── RepositoryList.jsx     # Repository list display
│   └── SearchBar.jsx          # Username search input
├── services/
│   └── githubApi.js           # GitHub API integration
├── App.jsx                    # Main application component
```

## Developer

This project is developed by [Umang Prajapati](https://phptutorialpoints.in/).

- **GitHub Repository**: [https://github.com/umang48/github-explorer](https://github.com/umang48/github-explorer)
- **Live Demo**: [https://github-explorer.phptutorialpoints.in/](https://github-explorer.phptutorialpoints.in/)
- **Developer Website**: [https://phptutorialpoints.in/](https://phptutorialpoints.in/)
├── index.css                  # Global styles
└── main.jsx                   # Application entry point
```

## Key Concepts Learned

- **Data Visualization** - Using Recharts for interactive charts
- **API Integration** - Working with GitHub REST API
- **Rate Limit Handling** - Monitoring and displaying API usage
- **Pagination** - Implementing client-side pagination
- **Error Handling** - Graceful error messages and loading states
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Component Architecture** - Modular, reusable React components

## License

MIT
