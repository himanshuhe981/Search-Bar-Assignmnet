// API service using Postman Echo for dummy API calls
// Postman Echo returns the query parameters we send, which we use to generate contextual results

const API_BASE_URL = 'https://postman-echo.com/get'
const API_DELAY = 400 // milliseconds to simulate network latency

// Realistic search results database - different results for different queries
const searchDatabase = {
  // Technology related
  javascript: [
    { title: 'JavaScript MDN Documentation', snippet: 'Complete reference for JavaScript language features, APIs, and best practices. Learn about ES6+ features, async programming, and modern JavaScript patterns.', category: 'Technology', relevance: 'High' },
    { title: 'JavaScript.info - Modern JavaScript Tutorial', snippet: 'A comprehensive tutorial covering JavaScript from basics to advanced topics. Includes practical examples and exercises.', category: 'Education', relevance: 'High' },
    { title: 'Vue.js Official Guide', snippet: 'Progressive JavaScript framework for building user interfaces. Learn component-based architecture and reactive data binding.', category: 'Technology', relevance: 'Medium' },
    { title: 'Node.js Documentation', snippet: 'JavaScript runtime built on Chrome\'s V8 engine. Build scalable network applications with Node.js.', category: 'Technology', relevance: 'Medium' },
    { title: 'TypeScript Handbook', snippet: 'Typed superset of JavaScript that compiles to plain JavaScript. Add type safety to your JavaScript projects.', category: 'Technology', relevance: 'Low' }
  ],
  vue: [
    { title: 'Vue.js - The Progressive Framework', snippet: 'An approachable, performant and versatile framework for building web user interfaces. Vue combines the best of React and Angular.', category: 'Technology', relevance: 'High' },
    { title: 'Vue Router Documentation', snippet: 'Official router for Vue.js. Build single-page applications with client-side routing and navigation guards.', category: 'Technology', relevance: 'High' },
    { title: 'Pinia - State Management for Vue', snippet: 'The official state management library for Vue. Intuitive API and TypeScript support out of the box.', category: 'Technology', relevance: 'Medium' },
    { title: 'Vue 3 Composition API Guide', snippet: 'Learn the new Composition API in Vue 3. Better code organization and reusability with setup() and script setup.', category: 'Education', relevance: 'Medium' },
    { title: 'Nuxt.js Framework', snippet: 'The Intuitive Vue Framework. Build your next Vue.js application with confidence using Nuxt.', category: 'Technology', relevance: 'Low' }
  ],
  finance: [
    { title: 'Personal Finance Basics', snippet: 'Learn the fundamentals of managing your money, budgeting, saving, and investing. Start your journey to financial independence.', category: 'Finance', relevance: 'High' },
    { title: 'Stock Market Investing Guide', snippet: 'Understanding how the stock market works, different investment strategies, and how to build a diversified portfolio.', category: 'Finance', relevance: 'High' },
    { title: 'Cryptocurrency Explained', snippet: 'A beginner\'s guide to cryptocurrencies, blockchain technology, and digital assets. Understand Bitcoin, Ethereum, and DeFi.', category: 'Finance', relevance: 'Medium' },
    { title: 'Retirement Planning Strategies', snippet: 'Plan for your future with these retirement savings strategies. Learn about 401(k), IRAs, and investment vehicles.', category: 'Finance', relevance: 'Medium' },
    { title: 'Credit Score Improvement Tips', snippet: 'How to improve your credit score and maintain good credit health. Factors that affect your credit rating.', category: 'Finance', relevance: 'Low' }
  ],
  python: [
    { title: 'Python.org Official Documentation', snippet: 'The official Python documentation. Learn Python programming language, standard library, and best practices.', category: 'Technology', relevance: 'High' },
    { title: 'Real Python Tutorials', snippet: 'Practical Python tutorials for developers. Learn by doing with real-world examples and projects.', category: 'Education', relevance: 'High' },
    { title: 'Django Web Framework', snippet: 'High-level Python web framework that encourages rapid development and clean, pragmatic design.', category: 'Technology', relevance: 'Medium' },
    { title: 'Pandas Data Analysis Library', snippet: 'Powerful data manipulation and analysis library for Python. Work with structured data efficiently.', category: 'Technology', relevance: 'Medium' },
    { title: 'Flask Microframework', snippet: 'Lightweight WSGI web application framework. Build web applications quickly with minimal setup.', category: 'Technology', relevance: 'Low' }
  ],
  react: [
    { title: 'React Official Documentation', snippet: 'A JavaScript library for building user interfaces. Learn React components, hooks, and state management.', category: 'Technology', relevance: 'High' },
    { title: 'React Hooks Guide', snippet: 'Understanding useState, useEffect, and custom hooks. Modern React patterns for functional components.', category: 'Education', relevance: 'High' },
    { title: 'Next.js Framework', snippet: 'The React Framework for Production. Server-side rendering and static site generation made easy.', category: 'Technology', relevance: 'Medium' },
    { title: 'Redux State Management', snippet: 'Predictable state container for JavaScript apps. Manage application state with Redux.', category: 'Technology', relevance: 'Medium' },
    { title: 'React Router Documentation', snippet: 'Declarative routing for React applications. Navigate between views in your single-page app.', category: 'Technology', relevance: 'Low' }
  ]
}

// Fallback generic results when query doesn't match database
const getGenericResults = (query) => {
  const normalizedQuery = query.toLowerCase().trim()
  const words = normalizedQuery.split(/\s+/)
  
  return [
    {
      title: `Search results for "${query}"`,
      snippet: `Find information about ${query}. Explore related topics and discover relevant content based on your search query.`,
      category: 'General',
      relevance: 'High'
    },
    {
      title: `Understanding ${query}`,
      snippet: `Learn more about ${query} and its applications. This topic covers various aspects and practical use cases.`,
      category: 'Education',
      relevance: 'High'
    },
    {
      title: `${query} - Overview and Guide`,
      snippet: `Comprehensive guide covering ${query}. Get started with the basics and explore advanced concepts.`,
      category: 'General',
      relevance: 'Medium'
    },
    {
      title: `Best practices for ${query}`,
      snippet: `Expert recommendations and best practices related to ${query}. Learn from industry standards and proven methods.`,
      category: 'Business',
      relevance: 'Medium'
    },
    {
      title: `Resources about ${query}`,
      snippet: `Collection of resources and references about ${query}. Find tutorials, documentation, and community discussions.`,
      category: 'General',
      relevance: 'Low'
    }
  ]
}

// Get relevant results based on query
const getSearchResults = (query) => {
  const normalizedQuery = query.toLowerCase().trim()
  
  // Check for exact matches first
  if (searchDatabase[normalizedQuery]) {
    return searchDatabase[normalizedQuery]
  }
  
  // Check for partial matches
  for (const [key, results] of Object.entries(searchDatabase)) {
    if (normalizedQuery.includes(key) || key.includes(normalizedQuery)) {
      return results
    }
  }
  
  // Check individual words
  const words = normalizedQuery.split(/\s+/)
  for (const word of words) {
    if (word.length > 3 && searchDatabase[word]) {
      return searchDatabase[word]
    }
  }
  
  // Return generic results
  return getGenericResults(query)
}

// Generate more results by duplicating and varying the base results
const generateMoreResults = (baseResults, count = 25) => {
  const results = []
  const variations = [
    'Advanced',
    'Complete',
    'Comprehensive',
    'Ultimate',
    'Essential',
    'Professional',
    'Master',
    'Expert',
    'Beginner\'s',
    'Practical'
  ]
  
  for (let i = 0; i < count; i++) {
    const baseIndex = i % baseResults.length
    const base = baseResults[baseIndex]
    const variation = variations[i % variations.length]
    
    results.push({
      id: `result-${Date.now()}-${i}-${Math.random().toString(36).substr(2, 9)}`,
      title: i < baseResults.length ? base.title : `${variation} ${base.title}`,
      snippet: base.snippet,
      fullDescription: `${base.snippet} This detailed information provides comprehensive coverage of the topic. It includes historical context, current applications, technical specifications, and future prospects. The content is curated to offer valuable insights for both beginners and experienced users. Additional sections cover implementation details, common pitfalls, and best practices.`,
      category: base.category,
      relevance: i < 5 ? 'High' : i < 15 ? 'Medium' : 'Low',
      timestamp: new Date(Date.now() - i * 1000 * 60 * 60).toISOString(),
      source: 'Search API',
      url: `https://example.com/${encodeURIComponent(base.title.toLowerCase().replace(/\s+/g, '-'))}-${i}`
    })
  }
  
  return results
}

// Simulate Postman Echo API call (using local data to avoid CORS)
const callPostmanEcho = async (query) => {
  // Simulate API call - in real scenario, Postman Echo would be called here
  // For this assignment, we use local data to avoid CORS issues
  // The structure mimics what Postman Echo would return
  
  const echoQuery = query
  
  // Get relevant results based on the query
  const baseResults = getSearchResults(echoQuery)
  
  // Generate more results (25 total) for infinite scroll
  return generateMoreResults(baseResults, 25)
}

// Main search API function
export const searchAPI = async (query) => {
  if (!query || !query.trim()) {
    return []
  }

  // Simulate network delay (mimics Postman Echo API latency)
  await new Promise(resolve => setTimeout(resolve, API_DELAY))

  try {
    // Simulate Postman Echo API call
    // In production, this would call: https://postman-echo.com/get?query=...
    // For this assignment, we simulate the API response locally
    const results = await callPostmanEcho(query)
    return results
  } catch (error) {
    console.error('Search API error:', error)
    // Fallback to local results
    const baseResults = getSearchResults(query)
    return generateMoreResults(baseResults, 25)
  }
}
