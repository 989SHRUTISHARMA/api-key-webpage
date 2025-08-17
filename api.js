// Configuration object for API settings
const API_CONFIG = {
    BASE_URL: 'YOUR_API_URL_HERE',
    API_KEY: 'YOUR_API_KEY_HERE',
    HEADERS: {
        'Authorization': 'Bearer YOUR_API_KEY_HERE',
        'Content-Type': 'application/json'
    }
};

/**
 * Fetches data from the specified API endpoint
 * @param {string} endpoint - The specific endpoint to fetch from
 * @param {Object} options - Additional fetch options (optional)
 * @returns {Promise<Object>} The fetched data
 * @throws {Error} If the fetch operation fails
 */
async function fetchDataFromAPI(endpoint, options = {}) {
    try {
        // Construct the full URL
        const url = new URL(endpoint, API_CONFIG.BASE_URL);
        
        // Merge default headers with any custom options
        const fetchOptions = {
            method: 'GET',
            headers: API_CONFIG.HEADERS,
            ...options
        };

        // Perform the fetch operation
        const response = await fetch(url, fetchOptions);

        // Check if the response is ok (status in the range 200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        // Parse and return the JSON data
        const data = await response.json();
        console.log('Fetched data:', data);
        return data;

    } catch (error) {
        console.error('Error fetching data:', error.message);
        throw error; // Re-throw the error for handling by the calling code
    }
}

// Example usage of the fetch function
async function init() {
    try {
        // Example endpoint - replace with your specific endpoint
        const endpoint = '/api/data';
        
        // Optional: Additional request options
        const options = {
            method: 'GET',
            headers: {
                ...API_CONFIG.HEADERS,
                'Custom-Header': 'value'
            }
        };

        const data = await fetchDataFromAPI(endpoint, options);
        // Process the data as needed
        return data;

    } catch (error) {
        // Handle any errors that occurred during the fetch
        console.error('Failed to fetch data:', error);
    }
}

// Call the initialization function
init();