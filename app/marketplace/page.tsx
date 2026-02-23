'use client'

import { useState } from 'react'
import { Sidebar } from '@/components/sidebar'
import { Navbar } from '@/components/navbar'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Search, Filter, ShoppingCart, X } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import MarketplaceListings from '@/components/marketplace-listings'

export default function MarketplacePage() {
  const { toast } = useToast()
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const [filters, setFilters] = useState({
    minPrice: '',
    maxPrice: '',
    verification: 'all',
    location: 'all',
  })

  const handleApplyFilters = () => {
    setIsFilterOpen(false)
    toast({
      title: 'Filters Applied',
      description: `Showing results with your filter criteria`,
      variant: 'default',
    })
  }

  const handleResetFilters = () => {
    setFilters({
      minPrice: '',
      maxPrice: '',
      verification: 'all',
      location: 'all',
    })
    toast({
      title: 'Filters Reset',
      description: 'Showing all listings',
      variant: 'default',
    })
  }

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-blue-50 via-cyan-50 to-emerald-50">
          <div className="space-y-8">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold text-foreground">Carbon Credits Marketplace</h1>
              <p className="text-muted-foreground mt-1">Buy and sell verified blue carbon credits</p>
            </div>

            {/* Filters and Search */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="md:col-span-3 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search credits by project, credit ID..."
                  className="w-full pl-10 pr-4 py-2 rounded-lg bg-background border border-border text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
              </div>
              <Dialog open={isFilterOpen} onOpenChange={setIsFilterOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" className="flex items-center justify-center gap-2 bg-transparent">
                    <Filter className="w-4 h-4" />
                    Filter
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Filter Listings</DialogTitle>
                    <DialogDescription>Refine your marketplace search</DialogDescription>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    {/* Price Range */}
                    <div className="space-y-2">
                      <Label className="text-foreground font-medium">Price Range (₹ per tCO2e)</Label>
                      <div className="flex gap-2 items-center">
                        <Input
                          type="number"
                          placeholder="Min"
                          value={filters.minPrice}
                          onChange={(e) => setFilters({ ...filters, minPrice: e.target.value })}
                          className="flex-1"
                        />
                        <span className="text-muted-foreground">-</span>
                        <Input
                          type="number"
                          placeholder="Max"
                          value={filters.maxPrice}
                          onChange={(e) => setFilters({ ...filters, maxPrice: e.target.value })}
                          className="flex-1"
                        />
                      </div>
                    </div>

                    {/* Verification Score */}
                    <div className="space-y-2">
                      <Label className="text-foreground font-medium">Minimum Verification</Label>
                      <Select value={filters.verification} onValueChange={(value) => setFilters({ ...filters, verification: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select verification score" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Scores</SelectItem>
                          <SelectItem value="90">90% and above</SelectItem>
                          <SelectItem value="95">95% and above</SelectItem>
                          <SelectItem value="98">98% and above</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Location */}
                    <div className="space-y-2">
                      <Label className="text-foreground font-medium">Location</Label>
                      <Select value={filters.location} onValueChange={(value) => setFilters({ ...filters, location: value })}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select location" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="all">All Locations</SelectItem>
                          <SelectItem value="asia">Asia</SelectItem>
                          <SelectItem value="americas">Americas</SelectItem>
                          <SelectItem value="europe">Europe</SelectItem>
                          <SelectItem value="africa">Africa</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t border-border">
                      <Button
                        variant="outline"
                        className="flex-1"
                        onClick={handleResetFilters}
                      >
                        Reset
                      </Button>
                      <Button
                        className="flex-1 bg-primary hover:bg-primary/90 text-white"
                        onClick={handleApplyFilters}
                      >
                        Apply Filters
                      </Button>
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-foreground">Total Listed</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-primary">85,400</div>
                  <p className="text-xs text-muted-foreground mt-1">Credits available for sale</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-foreground">Average Price</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-secondary">₹1,038</div>
                  <p className="text-xs text-muted-foreground mt-1">Per tCO2e (INR)</p>
                </CardContent>
              </Card>
              <Card className="hover:shadow-lg transition-shadow">
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-foreground">Total Traded</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-accent">₹149.4M</div>
                  <p className="text-xs text-muted-foreground mt-1">Marketplace volume (INR)</p>
                </CardContent>
              </Card>
            </div>

            {/* Listings */}
            <MarketplaceListings />
          </div>
        </main>
      </div>
    </div>
  )
}
