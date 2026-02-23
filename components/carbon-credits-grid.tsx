'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Copy, ExternalLink } from 'lucide-react'
import { useState } from 'react'

interface Credit {
  id: string
  projectName: string
  creditId: string
  ownerWallet: string
  transactionHash: string
  amount: number
  issuedDate: string
}

const credits: Credit[] = [
  {
    id: '1',
    projectName: 'Mangrove Restoration - Sundarbans',
    creditId: 'BCR-2024-001',
    ownerWallet: '0x742d35Cc6634C0532925a3b844Bc830e61b4c7e0',
    transactionHash: '0x3a5e8c4d9f2b1e7a6c4d9f2b1e7a6c4d9f2b1e7a',
    amount: 12500,
    issuedDate: '2024-01-15',
  },
  {
    id: '2',
    projectName: 'Mangrove Restoration - Sundarbans',
    creditId: 'BCR-2024-002',
    ownerWallet: '0x742d35Cc6634C0532925a3b844Bc830e61b4c7e0',
    transactionHash: '0x2b4f9d5e1a8c3d7e9b2f4a6c8e1d3f5a7c9b1e2d',
    amount: 8200,
    issuedDate: '2024-02-01',
  },
  {
    id: '3',
    projectName: 'Seagrass Conservation - Florida Keys',
    creditId: 'BCR-2024-003',
    ownerWallet: '0x742d35Cc6634C0532925a3b844Bc830e61b4c7e0',
    transactionHash: '0x5f8a2c1d4e7b9f3a6c8e1d9f2a4b6c8e1d3f5a7c',
    amount: 10100,
    issuedDate: '2024-02-05',
  },
  {
    id: '4',
    projectName: 'Wetland Protection - Louisiana',
    creditId: 'BCR-2024-004',
    ownerWallet: '0x742d35Cc6634C0532925a3b844Bc830e61b4c7e0',
    transactionHash: '0x7c9e1f3d5b8a2e4c6f8a1d3e5f7a9b1c3e5f7a9b',
    amount: 7700,
    issuedDate: '2024-02-10',
  },
]

export default function CarbonCreditsGrid() {
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const truncateAddress = (address: string) => {
    return `${address.slice(0, 8)}...${address.slice(-6)}`
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-foreground">Your Credits</h2>
        <span className="text-sm text-muted-foreground">{credits.length} credit batches</span>
      </div>

      <div className="space-y-4">
        {credits.map((credit) => (
          <Card key={credit.id} className="hover:shadow-lg transition-shadow overflow-hidden">
            <CardHeader className="pb-3">
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <CardTitle className="text-base text-foreground">{credit.creditId}</CardTitle>
                    <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
                      {credit.amount.toLocaleString()} tCO2e
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">{credit.projectName}</p>
                </div>
              </div>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Wallet Address */}
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-medium">Owner Wallet Address</p>
                <div className="flex items-center gap-2 bg-muted p-3 rounded-lg">
                  <code className="text-sm font-mono text-foreground flex-1">{truncateAddress(credit.ownerWallet)}</code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(credit.ownerWallet, `wallet-${credit.id}`)}
                    className="h-8 w-8 p-0"
                  >
                    <Copy className={`w-4 h-4 ${copiedId === `wallet-${credit.id}` ? 'text-emerald-600' : 'text-muted-foreground'}`} />
                  </Button>
                </div>
              </div>

              {/* Transaction Hash */}
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground font-medium">Transaction Hash</p>
                <div className="flex items-center gap-2 bg-muted p-3 rounded-lg">
                  <code className="text-sm font-mono text-foreground flex-1">{truncateAddress(credit.transactionHash)}</code>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => copyToClipboard(credit.transactionHash, `hash-${credit.id}`)}
                    className="h-8 w-8 p-0"
                  >
                    <Copy className={`w-4 h-4 ${copiedId === `hash-${credit.id}` ? 'text-emerald-600' : 'text-muted-foreground'}`} />
                  </Button>
                </div>
              </div>

              {/* Issued Date & Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium">Issued:</span> {credit.issuedDate}
                </p>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-1 bg-transparent"
                    onClick={() => {
                      const blockExplorerUrl = `https://etherscan.io/tx/${credit.transactionHash}`
                      window.open(blockExplorerUrl, '_blank')
                    }}
                  >
                    <ExternalLink className="w-3 h-3" />
                    View Block
                  </Button>
                  <Button 
                    size="sm" 
                    className="bg-primary hover:bg-primary/90 text-white"
                    onClick={() => {
                      // Scroll to transfer form
                      const transferForm = document.querySelector('[data-transfer-form]')
                      if (transferForm) {
                        transferForm.scrollIntoView({ behavior: 'smooth' })
                      }
                    }}
                  >
                    Transfer
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
