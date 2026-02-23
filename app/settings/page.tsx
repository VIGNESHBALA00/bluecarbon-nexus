'use client'

import { useState, useEffect } from 'react'
import { Sidebar } from '@/components/sidebar'
import { Navbar } from '@/components/navbar'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Mail, Lock, Bell, Eye } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'

export default function SettingsPage() {
  const { toast } = useToast()
  
  // Account Information State
  const [accountData, setAccountData] = useState({
    fullName: 'Admin User',
    email: 'admin@bluecarbon.io',
    organization: 'Blue Carbon Registry',
    role: 'Verifier',
  })

  // Load saved profile data on mount
  useEffect(() => {
    const savedProfile = localStorage.getItem('userProfile')
    if (savedProfile) {
      try {
        setAccountData(JSON.parse(savedProfile))
      } catch (error) {
        console.error('Failed to load saved profile:', error)
      }
    }
  }, [])

  // Security State
  const [securityData, setSecurityData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  // Notification Settings State
  const [notifications, setNotifications] = useState({
    projects: true,
    mrvReports: true,
    marketplace: true,
    systemUpdates: true,
  })

  // Handlers for Account Information
  const handleAccountChange = (field: string, value: string) => {
    setAccountData(prev => ({ ...prev, [field]: value }))
  }

  const handleSaveAccountChanges = () => {
    if (!accountData.fullName || !accountData.email || !accountData.organization) {
      toast({
        title: "Validation Error",
        description: "Please fill in all required fields",
        variant: "destructive",
      })
      return
    }
    // Save to localStorage
    localStorage.setItem('userProfile', JSON.stringify(accountData))
    toast({
      title: "Success",
      description: "Account information updated successfully",
      variant: "default",
    })
  }

  // Handlers for Security
  const handleSecurityChange = (field: string, value: string) => {
    setSecurityData(prev => ({ ...prev, [field]: value }))
  }

  const handleUpdatePassword = () => {
    if (!securityData.currentPassword || !securityData.newPassword) {
      toast({
        title: "Validation Error",
        description: "Please enter current and new password",
        variant: "destructive",
      })
      return
    }

    if (securityData.newPassword !== securityData.confirmPassword) {
      toast({
        title: "Validation Error",
        description: "New passwords do not match",
        variant: "destructive",
      })
      return
    }

    // Simulate password update
    setSecurityData({ currentPassword: '', newPassword: '', confirmPassword: '' })
    toast({
      title: "Success",
      description: "Password updated successfully",
      variant: "default",
    })
  }

  const handleEnable2FA = () => {
    toast({
      title: "Two-Factor Authentication",
      description: "Check your email for setup instructions",
      variant: "default",
    })
  }

  // Handlers for Notifications
  const handleNotificationChange = (field: keyof typeof notifications) => {
    setNotifications(prev => ({ ...prev, [field]: !prev[field] }))
    toast({
      title: "Notification Updated",
      description: `${field} notifications ${!notifications[field] ? 'enabled' : 'disabled'}`,
      variant: "default",
    })
  }

  // Handlers for Wallet & API
  const handleDisconnectWallet = () => {
    toast({
      title: "Wallet Disconnected",
      description: "Your wallet has been successfully disconnected",
      variant: "default",
    })
  }

  const handleRegenerateAPI = () => {
    toast({
      title: "API Key Regenerated",
      description: "Your new API key has been generated and sent to your email",
      variant: "default",
    })
  }

  const handleExportData = () => {
    toast({
      title: "Export Started",
      description: "Your account data will be sent to your email shortly",
      variant: "default",
    })
  }

  const handleDeleteAccount = () => {
    toast({
      title: "Delete Account",
      description: "Please confirm this action in your email. This action cannot be undone.",
      variant: "destructive",
    })
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50">
          <div className="space-y-8 max-w-3xl">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground">Settings</h1>
              <p className="text-muted-foreground mt-1">Manage your account and preferences</p>
            </div>

            {/* Account Settings */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Mail className="w-5 h-5" />
                  Account Information
                </CardTitle>
                <CardDescription>Update your profile details</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label className="text-foreground font-medium">Full Name</Label>
                    <Input 
                      value={accountData.fullName}
                      onChange={(e) => handleAccountChange('fullName', e.target.value)}
                      className="bg-muted" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground font-medium">Email Address</Label>
                    <Input 
                      value={accountData.email}
                      onChange={(e) => handleAccountChange('email', e.target.value)}
                      className="bg-muted" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground font-medium">Organization</Label>
                    <Input 
                      value={accountData.organization}
                      onChange={(e) => handleAccountChange('organization', e.target.value)}
                      className="bg-muted" 
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-foreground font-medium">Role</Label>
                    <Input 
                      value={accountData.role}
                      className="bg-muted" 
                      disabled 
                    />
                  </div>
                </div>
                <Button 
                  onClick={handleSaveAccountChanges}
                  className="bg-primary hover:bg-primary/90 text-white"
                >
                  Save Changes
                </Button>
              </CardContent>
            </Card>

            {/* Security Settings */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Lock className="w-5 h-5" />
                  Security
                </CardTitle>
                <CardDescription>Manage password and security options</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-foreground font-medium">Current Password</Label>
                  <Input 
                    type="password" 
                    placeholder="••••••••"
                    value={securityData.currentPassword}
                    onChange={(e) => handleSecurityChange('currentPassword', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground font-medium">New Password</Label>
                  <Input 
                    type="password" 
                    placeholder="••••••••"
                    value={securityData.newPassword}
                    onChange={(e) => handleSecurityChange('newPassword', e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-foreground font-medium">Confirm Password</Label>
                  <Input 
                    type="password" 
                    placeholder="••••••••"
                    value={securityData.confirmPassword}
                    onChange={(e) => handleSecurityChange('confirmPassword', e.target.value)}
                  />
                </div>
                <Button 
                  onClick={handleUpdatePassword}
                  className="bg-primary hover:bg-primary/90 text-white"
                >
                  Update Password
                </Button>

                {/* Two-Factor Auth */}
                <div className="border-t border-border pt-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-foreground">Two-Factor Authentication</p>
                      <p className="text-sm text-muted-foreground mt-1">Add an extra layer of security to your account</p>
                    </div>
                    <Button 
                      variant="outline"
                      onClick={handleEnable2FA}
                    >
                      Enable 2FA
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Notification Settings */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bell className="w-5 h-5" />
                  Notifications
                </CardTitle>
                <CardDescription>Control how you receive updates</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  {
                    title: 'Project Submissions',
                    desc: 'Receive alerts when new projects are submitted for verification',
                    key: 'projects',
                  },
                  {
                    title: 'MRV Reports',
                    desc: 'Get notified when MRV reports are submitted',
                    key: 'mrvReports',
                  },
                  {
                    title: 'Marketplace Activity',
                    desc: 'Receive updates on marketplace trades and listings',
                    key: 'marketplace',
                  },
                  {
                    title: 'System Updates',
                    desc: 'Get notified about important system maintenance and updates',
                    key: 'systemUpdates',
                  },
                ].map((notification) => (
                  <div key={notification.key} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div>
                      <p className="font-medium text-foreground">{notification.title}</p>
                      <p className="text-sm text-muted-foreground mt-1">{notification.desc}</p>
                    </div>
                    <Checkbox
                      checked={notifications[notification.key as keyof typeof notifications]}
                      onCheckedChange={() => handleNotificationChange(notification.key as keyof typeof notifications)}
                    />
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Wallet & API */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Eye className="w-5 h-5" />
                  Wallet & API Integration
                </CardTitle>
                <CardDescription>Manage blockchain wallet and API keys</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-2">
                  <Label className="text-foreground font-medium">Connected Wallet</Label>
                  <div className="flex items-center gap-2 p-3 bg-muted rounded-lg">
                    <div className="w-2 h-2 bg-emerald-600 rounded-full" />
                    <code className="text-sm font-mono text-foreground flex-1">0x742d35Cc6634C0532925a3b844Bc830e61b4c7e0</code>
                    <Button 
                      variant="ghost" 
                      size="sm"
                      onClick={handleDisconnectWallet}
                    >
                      Disconnect
                    </Button>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-foreground font-medium">API Key</Label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="password"
                      defaultValue="bcr_live_xxxxxxxxxxxxxxxxxxxx"
                      className="bg-muted"
                      disabled
                    />
                    <Button 
                      variant="outline" 
                      size="sm"
                      onClick={handleRegenerateAPI}
                    >
                      Regenerate
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Data & Privacy */}
            <Card className="hover:shadow-lg transition-shadow border-destructive/20">
              <CardHeader>
                <CardTitle className="text-foreground">Data & Privacy</CardTitle>
                <CardDescription>Manage your data</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button 
                  variant="outline" 
                  className="w-full justify-start text-foreground hover:text-foreground bg-transparent"
                  onClick={handleExportData}
                >
                  Export Account Data
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full justify-start text-destructive hover:text-destructive bg-transparent"
                  onClick={handleDeleteAccount}
                >
                  Delete Account
                </Button>
              </CardContent>
            </Card>
          </div>
        </main>
      </div>
    </div>
  )
}
