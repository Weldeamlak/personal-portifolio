import { useState, useEffect } from "react";
import { fetchUserRepos } from "../services/githubService";

/**
 * Custom hook to fetch and manage GitHub repositories.
 * @returns {Object} { repos, loading, error }
 */
export const useGitHubRepos = () => {
    const [repos, setRepos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const getRepos = async () => {
            try {
                const data = await fetchUserRepos();
                setRepos(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        getRepos();
    }, []);

    return { repos, loading, error };
};
