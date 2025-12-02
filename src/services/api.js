/**
 * API Service for Search Tool
 * Uses Postman Echo to simulate API calls
 */

// Simulated delay to mimic real API latency
const API_DELAY = 500 // milliseconds

// Mock data generator for creating realistic search results
const generateMockResults = (query, count = 20) => {
  const categories = ['Finance', 'Technology', 'Business', 'Science', 'Health', 'Education']
  const templates = [
    {
      title: `Understanding ${query} in Modern Finance`,
      snippet: `Explore the fundamentals of ${query} and how it impacts today's financial landscape. This comprehensive guide covers key concepts and practical applications.`,
      category: 'Finance'
    },
    {
      title: `${query}: A Complete Guide`,
      snippet: `Discover everything you need to know about ${query}. From basic concepts to advanced strategies, this resource provides valuable insights.`,
      category: 'Education'
    },
    {
      title: `The Future of ${query}`,
      snippet: `What does the future hold for ${query}? Learn about emerging trends, innovations, and predictions from industry experts.`,
      category: 'Technology'
    },
    {
      title: `${query} Best Practices`,
      snippet: `Master ${query} with these proven best practices. Learn from real-world examples and expert recommendations.`,
      category: 'Business'
    },
    {
      title: `How ${query} Works`,
      snippet: `A detailed explanation of how ${query} functions, including technical details and practical examples.`,
      category: 'Science'
    }
  ]

  return Array.from({ length: count }, (_, index) => {
    const template = templates[index % templates.length]
    const category = categories[index % categories.length]
    
    return {
      id: `result-${Date.now()}-${index}`,
      title: template.title.replace(query, query.charAt(0).toUpperCase() + query.slice(1)),
      snippet: template.snippet.replace(query, query),
      fullDescription: `${template.snippet} This is additional detailed information about ${query}. It covers various aspects including historical context, current applications, and future prospects. The content is designed to provide comprehensive insights for users seeking in-depth knowledge.`,
      category: category,
      relevance: index < 5 ? 'High' : index < 10 ? 'Medium' : 'Low',
      timestamp: new Date().toISOString()
    }
  })
}

/**
 * Simulates API call with Postman Echo
 * In a real application, this would make an actual HTTP request
 */
const simulateAPICall = async (query) => {
  // Simulate network delay
  await new Promise(resolve => setTimeout(resolve, API_DELAY))
  
  // Generate mock results based on query
  const results = generateMockResults(query.toLowerCase(), 25)
  
  // Simulate Postman Echo response structure
  return {
    data: results,
    status: 200,
    message: 'Success'
  }
}

/**
 * Search API function
 * @param {string} query - Search query string
 * @returns {Promise<Array>} Array of search results
 */
export const searchAPI = async (query) => {
  if (!query || !query.trim()) {
    return []
  }

  try {
    // In production, this would be:
    // const response = await fetch(`https://postman-echo.com/get?query=${encodeURIComponent(query)}`)
    // const data = await response.json()
    
    // For this assignment, we simulate the API call
    const response = await simulateAPICall(query)
    return response.data
  } catch (error) {
    console.error('API Error:', error)
    throw new Error('Failed to fetch search results. Please try again.')
  }
}

/**
 * Alternative: Real API integration example
 * Uncomment and modify to use a real API like Unsplash
 */
/*
export const searchUnsplashAPI = async (query) => {
  const API_KEY = 'YOUR_UNSPLASH_API_KEY'
  const response = await fetch(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&per_page=20`,
    {
      headers: {
        'Authorization': `Client-ID ${API_KEY}`
      }
    }
  )
  
  if (!response.ok) {
    throw new Error('API request failed')
  }
  
  const data = await response.json()
  return data.results.map((item, index) => ({
    id: item.id,
    title: item.description || `Image ${index + 1}`,
    snippet: item.alt_description || 'No description available',
    fullDescription: item.description || item.alt_description || 'No detailed description available',
    category: 'Photography',
    imageUrl: item.urls.regular,
    relevance: 'High'
  }))
}
*/

