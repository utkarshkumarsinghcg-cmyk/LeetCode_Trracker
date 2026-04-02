
export const fetchLeetCodeData = async (username) => {
    try {
        const response = await fetch('/leetcode-api/graphql', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                query: `
          query getUserProfile($username: String!) {
            recentAcSubmissionList(username: $username, limit: 20) {
              id
              title
              titleSlug
              timestamp
            }
            matchedUser(username: $username) {
              submissionCalendar
            }
          }
        `,
                variables: {
                    username: username
                }
            })
        });

        if (!response.ok) {
            throw new Error('Network response was not ok');
        }

        const data = await response.json();
        return {
            recentSubmissions: data.data.recentAcSubmissionList,
            matchedUser: data.data.matchedUser
        };
    } catch (error) {
        console.error("Error fetching LeetCode data:", error);
        return null;
    }
};
