'use client'

import { useState, useEffect } from 'react'
import { Bell, Search, ChevronDown, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import { useToast } from '@/hooks/use-toast'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

export function Navbar() {
  const router = useRouter()
  const { toast } = useToast()
  const [searchQuery, setSearchQuery] = useState('')
  const [showSearchResults, setShowSearchResults] = useState(false)
  const [userProfile, setUserProfile] = useState({
    fullName: 'Admin User',
    email: 'admin@bluecarbon.io',
    organization: 'Blue Carbon Registry',
    role: 'Verifier',
  })

  useEffect(() => {
    // Load user profile from localStorage
    const savedProfile = localStorage.getItem('userProfile')
    if (savedProfile) {
      try {
        setUserProfile(JSON.parse(savedProfile))
      } catch (error) {
        console.error('Failed to parse saved profile:', error)
      }
    }
  }, [])

  // Sample search data
  const searchableItems = [
    { type: 'Project', name: 'Mangrove Restoration - Sundarbans', path: '/projects' },
    { type: 'Project', name: 'Seagrass Conservation - Florida Keys', path: '/projects' },
    { type: 'Report', name: 'MRV Report Q1 2024', path: '/reports' },
    { type: 'Credit', name: 'BCR-2024-001', path: '/credits' },
    { type: 'Marketplace', name: 'Active Listings', path: '/marketplace' },
    { type: 'Verification', name: 'VER-2024-001', path: '/verification/details' },
  ]

  const filteredResults = searchQuery.trim() === '' 
    ? [] 
    : searchableItems.filter(item => 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.type.toLowerCase().includes(searchQuery.toLowerCase())
      )

  const handleSearch = (item: any) => {
    router.push(item.path)
    setSearchQuery('')
    setShowSearchResults(false)
    toast({
      title: 'Navigating',
      description: `Going to ${item.type}: ${item.name}`,
      variant: 'default',
    })
  }

  const handleNotifications = () => {
    toast({
      title: "Notifications",
      description: "You have 3 new notifications: 2 project approvals and 1 marketplace update",
      variant: "default",
    })
  }

  const handleMyProfile = () => {
    router.push('/settings')
  }

  const handleAccountSettings = () => {
    router.push('/settings')
  }

  const handleLogout = () => {
    // Clear any stored auth data
    localStorage.removeItem('authToken')
    localStorage.removeItem('userSession')
    sessionStorage.clear()
    
    toast({
      title: "Logged Out",
      description: "You have been successfully logged out",
      variant: "default",
    })
    
    // Redirect to home page
    router.push('/')
  }

  return (
    <header className="h-16 bg-white border-b border-border flex items-center justify-between px-6 sticky top-0 z-40" suppressHydrationWarning>
      <div className="flex-1 max-w-md">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search projects, reports..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value)
              setShowSearchResults(e.target.value.trim() !== '')
            }}
            onFocus={() => setShowSearchResults(searchQuery.trim() !== '')}
            className="w-full pl-10 pr-4 py-2 rounded-lg bg-muted text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            suppressHydrationWarning
          />
          {showSearchResults && filteredResults.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-lg shadow-lg z-50">
              <div className="max-h-64 overflow-y-auto">
                {filteredResults.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSearch(item)}
                    className="w-full text-left px-4 py-2 hover:bg-muted transition-colors border-b border-border last:border-b-0"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-foreground">{item.name}</p>
                        <p className="text-xs text-muted-foreground">{item.type}</p>
                      </div>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded">
                        {item.type}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
          {searchQuery.trim() !== '' && filteredResults.length === 0 && (
            <div className="absolute top-full left-0 right-0 mt-1 bg-white border border-border rounded-lg shadow-lg z-50 p-4">
              <p className="text-sm text-muted-foreground">No results found for "{searchQuery}"</p>
            </div>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4" suppressHydrationWarning>
        {/* Notifications */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button 
              variant="ghost" 
              size="icon" 
              className="relative" 
              suppressHydrationWarning
            >
              <Bell className="w-5 h-5 text-foreground" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80" suppressHydrationWarning>
            <div className="px-4 py-2">
              <h3 className="font-semibold text-foreground mb-2">Notifications</h3>
            </div>
            <DropdownMenuSeparator />
            <DropdownMenuItem suppressHydrationWarning className="flex flex-col items-start px-4 py-3 cursor-default hover:bg-transparent">
              <p className="text-sm font-medium text-foreground">Project Approved</p>
              <p className="text-xs text-muted-foreground mt-1">Mangrove Restoration - Sundarbans has been verified</p>
              <p className="text-xs text-muted-foreground">2 hours ago</p>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem suppressHydrationWarning className="flex flex-col items-start px-4 py-3 cursor-default hover:bg-transparent">
              <p className="text-sm font-medium text-foreground">New Marketplace Listing</p>
              <p className="text-xs text-muted-foreground mt-1">5000 credits listed at ₹1,204 per unit</p>
              <p className="text-xs text-muted-foreground">5 hours ago</p>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem suppressHydrationWarning className="flex flex-col items-start px-4 py-3 cursor-default hover:bg-transparent">
              <p className="text-sm font-medium text-foreground">Report Submitted</p>
              <p className="text-xs text-muted-foreground mt-1">Your MRV report has been received for review</p>
              <p className="text-xs text-muted-foreground">1 day ago</p>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleNotifications} className="text-center justify-center py-2">
              View All Notifications
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Profile Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="flex items-center gap-2" suppressHydrationWarning>
              <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                {userProfile.fullName.charAt(0).toUpperCase()}
              </div>
              <span className="text-sm font-medium text-foreground">{userProfile.fullName.split(' ')[0]}</span>
              <ChevronDown className="w-4 h-4 text-muted-foreground" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56" suppressHydrationWarning>
            <DropdownMenuItem suppressHydrationWarning disabled>
              <div className="flex flex-col gap-1">
                <p className="font-medium text-foreground">{userProfile.fullName}</p>
                <p className="text-xs text-muted-foreground">{userProfile.email}</p>
              </div>
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={handleMyProfile}>My Profile</DropdownMenuItem>
            <DropdownMenuItem onClick={handleAccountSettings}>Account Settings</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem className="text-destructive" onClick={handleLogout}>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
