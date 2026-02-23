'use client'

import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { TrendingUp, User, MapPin, Calendar } from 'lucide-react'
import { useToast } from '@/hooks/use-toast'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'

interface Listing {
  id: string
  creditId: string
  projectName: string
  seller: string
  location: string
  amount: number
  pricePerUnit: number
  totalPrice: number
  verificationScore: number
  issuedDate: string
}

const listings: Listing[] = [
  {
    id: '1',
    creditId: 'BCR-2024-001',
    projectName: 'Mangrove Restoration - Sundarbans',
    seller: 'Ocean Carbon Co.',
    location: 'Bangladesh',
    amount: 5000,
    pricePerUnit: 1204,
    totalPrice: 6017500,
    verificationScore: 98,
    issuedDate: '2024-01-15',
  },
  {
    id: '2',
    creditId: 'BCR-2024-002',
    projectName: 'Seagrass Conservation - Florida Keys',
    seller: 'Marine Ecosystems LLC',
    location: 'United States',
    amount: 3200,
    pricePerUnit: 1096,
    totalPrice: 3505920,
    verificationScore: 96,
    issuedDate: '2024-02-01',
  },
  {
    id: '3',
    creditId: 'BCR-2024-003',
    projectName: 'Wetland Protection - Louisiana',
    seller: 'GreenWater Fund',
    location: 'United States',
    amount: 4800,
    pricePerUnit: 1062,
    totalPrice: 5099520,
    verificationScore: 94,
    issuedDate: '2024-02-05',
  },
]

export default function MarketplaceListings() {
  const { toast } = useToast()
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null)
  const [purchaseAmount, setPurchaseAmount] = useState('')
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const getVerificationColor = (score: number) => {
    if (score >= 95) return 'bg-emerald-100 text-emerald-800'
    if (score >= 90) return 'bg-blue-100 text-blue-800'
    return 'bg-amber-100 text-amber-800'
  }

  const handleBuyClick = (listing: Listing) => {
    setSelectedListing(listing)
    setPurchaseAmount('')
    setIsDialogOpen(true)
  }

  const handleCompletePurchase = () => {
    if (!selectedListing || !purchaseAmount) {
      toast({
        title: 'Validation Error',
        description: 'Please enter an amount',
        variant: 'destructive',
      })
      return
    }

    const amount = parseFloat(purchaseAmount)

    if (isNaN(amount) || amount <= 0 || amount > selectedListing.amount) {
      toast({
        title: 'Validation Error',
        description: `Please enter an amount between 1 and ${selectedListing.amount}`,
        variant: 'destructive',
      })
      return
    }

    const totalCost = amount * selectedListing.pricePerUnit

    toast({
      title: 'Purchase Successful',
      description: `You purchased ${amount.toLocaleString()} tCO2e for ₹${totalCost.toLocaleString()}`,
    })

    setIsDialogOpen(false)
    setSelectedListing(null)
    setPurchaseAmount('')
  }

  const calculatedTotal =
    selectedListing && purchaseAmount
      ? parseFloat(purchaseAmount || '0') * selectedListing.pricePerUnit
      : 0

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Active Listings</h2>
        <span className="text-sm text-muted-foreground">
          {listings.length} offerings
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {listings.map((listing) => (
          <Card key={listing.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex justify-between items-start">
                <div>
                  <CardTitle>{listing.creditId}</CardTitle>
                  <p className="text-sm text-muted-foreground mt-1">
                    {listing.projectName}
                  </p>
                </div>
                <Badge className={getVerificationColor(listing.verificationScore)}>
                  {listing.verificationScore}%
                </Badge>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              <div className="flex items-center gap-2 text-sm">
                <User className="w-4 h-4 text-muted-foreground" />
                {listing.seller}
              </div>

              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-muted-foreground" />
                {listing.location}
              </div>

              <div className="grid grid-cols-2 gap-4 border-y py-3">
                <div>
                  <p className="text-xs text-muted-foreground">Amount</p>
                  <p className="text-lg font-bold">
                    {listing.amount.toLocaleString()} tCO2e
                  </p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Price / Unit</p>
                  <p className="text-lg font-bold text-primary">
                    ₹{listing.pricePerUnit.toLocaleString()}
                  </p>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <div>
                  <p className="text-xs text-muted-foreground">Total Price</p>
                  <p className="text-lg font-bold text-secondary">
                    ₹{listing.totalPrice.toLocaleString()}
                  </p>
                </div>
                <div className="text-xs text-muted-foreground flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {listing.issuedDate}
                </div>
              </div>

              <Button
                className="w-full bg-primary hover:bg-blue-700 text-white"
                onClick={() => handleBuyClick(listing)}
              >
                <TrendingUp className="w-4 h-4 mr-2" />
                Buy Now
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Purchase Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Purchase Carbon Credits</DialogTitle>
            <DialogDescription>
              {selectedListing && `From: ${selectedListing.seller}`}
            </DialogDescription>
          </DialogHeader>

          {selectedListing && (
            <div className="space-y-4 py-4">
              <div className="bg-muted p-3 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span>Project:</span>
                  <span className="font-medium">
                    {selectedListing.projectName}
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Available:</span>
                  <span className="font-medium">
                    {selectedListing.amount.toLocaleString()} tCO2e
                  </span>
                </div>

                <div className="flex justify-between">
                  <span>Price per Unit:</span>
                  <span className="font-medium">
                    ₹{selectedListing.pricePerUnit.toLocaleString()}
                  </span>
                </div>
              </div>

              <div className="space-y-2">
                <Label>Amount to Purchase</Label>
                <Input
                  type="number"
                  min="1"
                  max={selectedListing.amount}
                  value={purchaseAmount}
                  onChange={(e) => setPurchaseAmount(e.target.value)}
                  placeholder="Enter amount"
                />
              </div>

              {purchaseAmount && (
                <div className="bg-primary/10 p-3 rounded-lg flex justify-between">
                  <span className="font-medium">Total Cost:</span>
                  <span className="font-bold text-primary">
                    ₹{calculatedTotal.toLocaleString()}
                  </span>
                </div>
              )}

              <div className="flex gap-2 pt-4 border-t">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() => setIsDialogOpen(false)}
                >
                  Cancel
                </Button>

                <Button
                  className="flex-1 bg-primary hover:bg-blue-700 text-white"
                  onClick={handleCompletePurchase}
                >
                  Complete Purchase
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}