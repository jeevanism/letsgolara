package welcome

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/url"
	"os"
	"strings"
	"sync"
	"time"

	laravel "go.laravel.com"
	"go.laravel.com/inertia"
	"go.laravel.com/web"
)

type GitHubProfile struct {
	Login       string `json:"login"`
	Name        string `json:"name"`
	AvatarURL   string `json:"avatar_url"`
	HTMLURL     string `json:"html_url"`
	Bio         string `json:"bio"`
	PublicRepos int    `json:"public_repos"`
	Followers   int    `json:"followers"`
	NiceBadge   string `json:"nice_badge"`
}

type cachedProfile struct {
	profile   *GitHubProfile
	expiresAt time.Time
}

var (
	cacheMu      sync.RWMutex
	profileCache = make(map[string]cachedProfile)
	httpClient   = &http.Client{Timeout: 5 * time.Second}
)

func Show(r *web.Request) *web.Response {
	username := strings.TrimSpace(r.URL.Query().Get("user"))
	username = strings.TrimPrefix(username, "@")

	props := inertia.Props{
		"laravelVersion": laravel.Version,
		"searchedUser":   username,
		"github":         nil,
		"githubError":    "",
	}

	if username != "" {
		profile, err := fetchGitHubProfile(username)
		if err != nil {
			props["githubError"] = err.Error()
		} else {
			props["github"] = profile
		}
	}

	return inertia.Render("Welcome", props)
}

func Hello(r *web.Request) *web.Response {
	return web.HTML("<h1>welcome to Laravel Go</h1>")
}

func fetchGitHubProfile(username string) (*GitHubProfile, error) {
	key := strings.ToLower(username)

	// 1. Check in-memory cache first
	cacheMu.RLock()
	if entry, ok := profileCache[key]; ok && time.Now().Before(entry.expiresAt) {
		cacheMu.RUnlock()
		return entry.profile, nil
	}
	cacheMu.RUnlock()

	// 2. Fetch from GitHub API
	endpoint := fmt.Sprintf("https://api.github.com/users/%s", url.PathEscape(username))
	req, err := http.NewRequest(http.MethodGet, endpoint, nil)
	if err != nil {
		return nil, fmt.Errorf("invalid username")
	}

	req.Header.Set("Accept", "application/vnd.github+json")
	req.Header.Set("User-Agent", "Laravel-Go-Christmas-Card")
	if token := os.Getenv("GITHUB_TOKEN"); token != "" {
		req.Header.Set("Authorization", "Bearer "+token)
	}

	resp, err := httpClient.Do(req)
	if err != nil {
		return nil, fmt.Errorf("could not reach GitHub right now — try again in a moment")
	}
	defer resp.Body.Close()

	if resp.StatusCode == http.StatusNotFound {
		return nil, fmt.Errorf("GitHub user %q not found on Santa's list", username)
	}
	if resp.StatusCode == http.StatusForbidden {
		return nil, fmt.Errorf("GitHub rate limit reached — try again shortly")
	}
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("GitHub returned status %d", resp.StatusCode)
	}

	var profile GitHubProfile
	if err := json.NewDecoder(resp.Body).Decode(&profile); err != nil {
		return nil, fmt.Errorf("failed to read GitHub profile")
	}

	if profile.Name == "" {
		profile.Name = profile.Login
	}
	profile.NiceBadge = niceListBadge(profile.PublicRepos)

	// 3. Cache for 1 hour
	cacheMu.Lock()
	profileCache[key] = cachedProfile{
		profile:   &profile,
		expiresAt: time.Now().Add(time.Hour),
	}
	cacheMu.Unlock()

	return &profile, nil
}

func niceListBadge(repos int) string {
	switch {
	case repos >= 50:
		return "🌟 Santa's Lead Elf"
	case repos >= 20:
		return "🎁 Certified Nice List"
	case repos >= 5:
		return "⛄ Holiday Shipper"
	default:
		return "🎄 Festive Builder"
	}
}
