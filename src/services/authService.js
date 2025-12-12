// Authentication service using localStorage

export const authService = {
  // Register a new user
  signup: (userData) => {
    const users = JSON.parse(localStorage.getItem('users')) || []
    const existingUser = users.find(u => u.email === userData.email)
    
    if (existingUser) {
      return { success: false, message: 'User with this email already exists' }
    }
    
    users.push({
      id: Date.now().toString(),
      username: userData.username,
      email: userData.email,
      password: userData.password, // In production, this should be hashed
    })
    
    localStorage.setItem('users', JSON.stringify(users))
    return { success: true, message: 'User registered successfully' }
  },

  // Login user
  login: (email, password) => {
    const users = JSON.parse(localStorage.getItem('users')) || []
    const user = users.find(u => u.email === email && u.password === password)
    
    if (!user) {
      return { success: false, message: 'Invalid email or password' }
    }
    
    const session = {
      token: `token_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      userId: user.id,
      email: user.email,
      username: user.username,
      expiresAt: Date.now() + 7 * 24 * 60 * 60 * 1000 // 7 days
    }
    
    localStorage.setItem('session', JSON.stringify(session))
    return { success: true, message: 'Login successful', user: { id: user.id, username: user.username, email: user.email } }
  },

  // Logout user
  logout: () => {
    localStorage.removeItem('session')
  },

  // Check if user is authenticated
  isAuthenticated: () => {
    const session = JSON.parse(localStorage.getItem('session'))
    if (!session) return false
    
    // Check if session expired
    if (session.expiresAt && Date.now() > session.expiresAt) {
      localStorage.removeItem('session')
      return false
    }
    
    return true
  },

  // Get current user
  getCurrentUser: () => {
    const session = JSON.parse(localStorage.getItem('session'))
    if (!session || (session.expiresAt && Date.now() > session.expiresAt)) {
      return null
    }
    return { id: session.userId, username: session.username, email: session.email }
  }
}


