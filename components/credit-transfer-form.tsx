'use client'

import React from "react"

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { AlertCircle, CheckCircle } from 'lucide-react'
import { creditsAPI } from '@/lib/api'

interface TransferErrors {
  recipientWallet?: string
  amount?: string
}

export default function CreditTransferForm() {
  const [formData, setFormData] = useState({
    recipientWallet: '',
    amount: '',
  })

  const [errors, setErrors] = useState<TransferErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [successMessage, setSuccessMessage] = useState('')

  const validateForm = (): boolean => {
    const newErrors: TransferErrors = {}

    if (!formData.recipientWallet.trim()) {
      newErrors.recipientWallet = 'Wallet address is required'
    } else if (!formData.recipientWallet.match(/^0x[a-fA-F0-9]{40}$/)) {
      newErrors.recipientWallet = 'Invalid Ethereum address'
    }

    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Amount must be greater than 0'
    } else if (parseFloat(formData.amount) > 33300) {
      newErrors.amount = 'Insufficient available credits'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setIsSubmitting(true)

    try {
      const response = await creditsAPI.transfer({
        recipientWallet: formData.recipientWallet,
        amount: formData.amount
      })

      setSuccessMessage(response.message || `Successfully transferred ${parseFloat(formData.amount).toLocaleString()} credits to ${formData.recipientWallet.slice(0, 8)}...`)
      setFormData({
        recipientWallet: '',
        amount: '',
      })
      setIsSubmitting(false)

      // Clear success message after 5 seconds
      setTimeout(() => {
        setSuccessMessage('')
      }, 5000)
    } catch (error: any) {
      setErrors({ amount: error.message || 'Failed to transfer credits' })
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="hover:shadow-lg transition-shadow sticky top-6" data-transfer-form="true">
      <CardHeader>
        <CardTitle>Transfer Credits</CardTitle>
        <CardDescription>Send your carbon credits to another wallet</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Success Message */}
          {successMessage && (
            <div className="flex items-start gap-3 p-3 bg-emerald-50 border border-emerald-200 rounded-lg">
              <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <p className="text-sm text-emerald-800 font-medium">{successMessage}</p>
            </div>
          )}

          {/* Recipient Wallet */}
          <div className="space-y-2">
            <Label htmlFor="recipientWallet" className="text-foreground font-medium text-sm">
              Recipient Wallet Address
            </Label>
            <Input
              id="recipientWallet"
              value={formData.recipientWallet}
              onChange={(e) => setFormData({ ...formData, recipientWallet: e.target.value })}
              placeholder="0x742d35Cc6634C0532925a3b844Bc830e61b4c7e0"
              className={errors.recipientWallet ? 'border-destructive' : ''}
            />
            {errors.recipientWallet && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.recipientWallet}
              </p>
            )}
          </div>

          {/* Amount */}
          <div className="space-y-2">
            <Label htmlFor="amount" className="text-foreground font-medium text-sm">
              Amount (tCO2e)
            </Label>
            <Input
              id="amount"
              type="number"
              step="1"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              placeholder="Enter amount"
              className={errors.amount ? 'border-destructive' : ''}
            />
            {errors.amount && (
              <p className="text-xs text-destructive flex items-center gap-1">
                <AlertCircle className="w-3 h-3" />
                {errors.amount}
              </p>
            )}
            <p className="text-xs text-muted-foreground">Available: 33,300 tCO2e</p>
          </div>

          {/* Fee Info */}
          <div className="bg-muted p-3 rounded-lg">
            <p className="text-xs text-muted-foreground">
              <span className="font-medium">Transaction Fee:</span> 0.025 ETH (~₹4,150)
            </p>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-primary hover:bg-primary/90 text-white"
          >
            {isSubmitting ? 'Processing...' : 'Transfer Credits'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
