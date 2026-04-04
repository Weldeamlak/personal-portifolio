const GITHUB_USERNAME = "Weldeamlak";
const BASE_URL = "https://api.github.com";

/**
 * Fetches all public repositories for the user.
 * @returns {Promise<Array>} List of repositories.
 */
export const fetchUserRepos = async () => {
  try {
    const response = await fetch(`${BASE_URL}/users/${GITHUB_USERNAME}/repos?sort=stars&direction=desc`);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching repositories:", error);
    return [];
  }
};

/**
 * Fetches general user information.
 * @returns {Promise<Object>} User data.
 */
export const fetchUserData = async () => {
  try {
    const response = await fetch(`${BASE_URL}/users/${GITHUB_USERNAME}`);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching user data:", error);
    return null;
  }
};

/**
 * Fetches recent activity (events) for the user.
 * @returns {Promise<Array>} List of recent events.
 */
export const fetchUserEvents = async () => {
  try {
    const response = await fetch(`${BASE_URL}/users/${GITHUB_USERNAME}/events/public`);
    if (!response.ok) {
      throw new Error(`GitHub API error: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching user events:", error);
    return [];
  }
};
