import React from 'react'
import { CreditCard, Building2, Phone } from 'lucide-react'

const BankInfo = () => {
  const bankDetails = {
    bankName: 'Allied Bank Limited',
    accountTitle: 'RS 50 Games',
    accountNumber: '1234567890123456',
    iban: 'PK36ABPA0000001234567890',
    branchCode: '1234',
    phone: '+92 300 1234567'
  }

  return (
    <div className="card">
      <div className="flex items-center mb-4">
        <Building2 className="h-6 w-6 text-blue-600 mr-2" />
        <h2 className="text-2xl font-bold">Payment Information</h2>
      </div>
      
      <div className="space-y-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="font-bold mb-2 flex items-center">
            <CreditCard className="h-5 w-5 mr-2" />
            Bank Transfer Details
          </h3>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="font-medium">Bank:</span>
              <span>{bankDetails.bankName}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Account Title:</span>
              <span>{bankDetails.accountTitle}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Account Number:</span>
              <span className="font-mono">{bankDetails.accountNumber}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">IBAN:</span>
              <span className="font-mono text-xs">{bankDetails.iban}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-medium">Branch Code:</span>
              <span>{bankDetails.branchCode}</span>
            </div>
          </div>
        </div>
        
        <div className="bg-green-50 p-4 rounded-lg">
          <h3 className="font-bold mb-2 flex items-center">
            <Phone className="h-5 w-5 mr-2" />
            Contact for Payment Confirmation
          </h3>
          <p className="text-sm">
            After making payment, send screenshot to: <br />
            <strong>{bankDetails.phone}</strong>
          </p>
        </div>
        
        <div className="bg-yellow-50 p-4 rounded-lg">
          <h3 className="font-bold mb-2">Important Notes:</h3>
          <ul className="text-sm space-y-1">
            <li>• Send payment screenshot after transfer</li>
            <li>• Include your name and phone number</li>
            <li>• Tickets will be confirmed within 1 hour</li>
            <li>• Keep payment receipt for reference</li>
          </ul>
        </div>
      </div>
    </div>
  )
}

export default BankInfo
