
import React, { useState } from 'react';
import { ChevronLeft, Plus, ArrowUpRight, ArrowDownLeft, Gift } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

interface WalletScreenProps {
  onNavigate: (page: string) => void;
}

const WalletScreen: React.FC<WalletScreenProps> = ({ onNavigate }) => {
  const [showTopUp, setShowTopUp] = useState(false);
  const [topUpAmount, setTopUpAmount] = useState('');

  const quickAmounts = [50000, 100000, 200000, 500000];

  const transactions = [
    {
      id: 1,
      type: 'booking',
      title: 'Vet Consultation - Luna',
      amount: -150000,
      date: '2024-12-23',
      points: 150
    },
    {
      id: 2,
      type: 'topup',
      title: 'Wallet Top Up',
      amount: 200000,
      date: '2024-12-22',
      points: 0
    },
    {
      id: 3,
      type: 'booking',
      title: 'Grooming Service - Luna',
      amount: -85000,
      date: '2024-12-20',
      points: 85
    },
    {
      id: 4,
      type: 'reward',
      title: 'PetPass Welcome Bonus',
      amount: 50000,
      date: '2024-12-18',
      points: 500
    }
  ];

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(amount);
  };

  if (showTopUp) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pb-20">
        {/* Header */}
        <div className="bg-white shadow-sm px-6 py-4 flex items-center">
          <Button variant="ghost" onClick={() => setShowTopUp(false)} className="p-0 mr-4">
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-xl font-bold text-gray-900">Top Up Wallet</h1>
        </div>

        <div className="px-6 py-6 space-y-6">
          {/* Current Balance */}
          <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
            <CardContent className="p-6">
              <p className="text-green-100 text-sm">Current Balance</p>
              <h3 className="text-2xl font-bold">Rp 150,000</h3>
            </CardContent>
          </Card>

          {/* Top Up Amount */}
          <Card>
            <CardHeader>
              <CardTitle>Enter Amount</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="amount">Amount (Rp)</Label>
                <Input
                  id="amount"
                  type="number"
                  placeholder="Enter amount"
                  value={topUpAmount}
                  onChange={(e) => setTopUpAmount(e.target.value)}
                  className="text-lg py-3"
                />
              </div>

              {/* Quick Amount Buttons */}
              <div className="grid grid-cols-2 gap-3">
                {quickAmounts.map((amount) => (
                  <Button
                    key={amount}
                    variant="outline"
                    onClick={() => setTopUpAmount(amount.toString())}
                    className="h-12"
                  >
                    {formatCurrency(amount)}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <Card>
            <CardHeader>
              <CardTitle>Payment Method</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center p-3 border rounded-lg">
                <div className="w-8 h-8 bg-blue-500 rounded mr-3 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">G</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium">GoPay</p>
                  <p className="text-sm text-gray-600">Instant transfer</p>
                </div>
                <input type="radio" name="payment" defaultChecked />
              </div>

              <div className="flex items-center p-3 border rounded-lg">
                <div className="w-8 h-8 bg-red-500 rounded mr-3 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">O</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium">OVO</p>
                  <p className="text-sm text-gray-600">Instant transfer</p>
                </div>
                <input type="radio" name="payment" />
              </div>

              <div className="flex items-center p-3 border rounded-lg">
                <div className="w-8 h-8 bg-green-500 rounded mr-3 flex items-center justify-center">
                  <span className="text-white text-xs font-bold">D</span>
                </div>
                <div className="flex-1">
                  <p className="font-medium">DANA</p>
                  <p className="text-sm text-gray-600">Instant transfer</p>
                </div>
                <input type="radio" name="payment" />
              </div>
            </CardContent>
          </Card>

          {/* PetPoints Bonus */}
          <Card className="bg-gradient-to-r from-yellow-100 to-orange-100">
            <CardContent className="p-4">
              <div className="flex items-center">
                <Gift className="w-6 h-6 text-orange-500 mr-3" />
                <div>
                  <h3 className="font-semibold text-gray-900">Earn PetPoints!</h3>
                  <p className="text-sm text-gray-600">Get 1 point for every Rp 1,000 top up</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Bottom Action */}
        <div className="fixed bottom-20 left-0 right-0 bg-white border-t border-gray-200 p-4">
          <Button
            disabled={!topUpAmount || parseInt(topUpAmount) < 10000}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white py-3 text-lg font-medium rounded-xl"
          >
            Top Up {topUpAmount ? formatCurrency(parseInt(topUpAmount)) : ''}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4 flex items-center">
        <Button variant="ghost" onClick={() => onNavigate('dashboard')} className="p-0 mr-4">
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-xl font-bold text-gray-900">Wallet</h1>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Balance Cards */}
        <div className="space-y-4">
          <Card className="bg-gradient-to-r from-green-500 to-emerald-500 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-green-100 text-sm">Wallet Balance</p>
                  <h3 className="text-3xl font-bold">Rp 150,000</h3>
                </div>
                <Button
                  onClick={() => setShowTopUp(true)}
                  className="bg-white text-green-600 hover:bg-gray-100"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Top Up
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center mb-2">
                    <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
                      <span className="text-orange-500 font-bold">P</span>
                    </div>
                    <p className="text-orange-100 text-sm">PetPoints</p>
                  </div>
                  <h3 className="text-3xl font-bold">2,450</h3>
                  <p className="text-orange-100 text-sm">≈ Rp 24,500 value</p>
                </div>
                <Button
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-orange-500"
                >
                  Redeem
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <Card>
          <CardContent className="p-4">
            <div className="grid grid-cols-3 gap-4">
              <Button variant="outline" className="h-16 flex-col">
                <ArrowUpRight className="w-5 h-5 mb-1" />
                <span className="text-xs">Send</span>
              </Button>
              <Button variant="outline" className="h-16 flex-col">
                <ArrowDownLeft className="w-5 h-5 mb-1" />
                <span className="text-xs">Request</span>
              </Button>
              <Button variant="outline" className="h-16 flex-col">
                <Gift className="w-5 h-5 mb-1" />
                <span className="text-xs">Rewards</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Transaction History */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {transactions.map((transaction) => (
              <div key={transaction.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${
                    transaction.type === 'booking' ? 'bg-red-100' :
                    transaction.type === 'topup' ? 'bg-green-100' : 'bg-yellow-100'
                  }`}>
                    {transaction.type === 'booking' ? (
                      <ArrowUpRight className="w-5 h-5 text-red-500" />
                    ) : transaction.type === 'topup' ? (
                      <ArrowDownLeft className="w-5 h-5 text-green-500" />
                    ) : (
                      <Gift className="w-5 h-5 text-yellow-500" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{transaction.title}</p>
                    <p className="text-sm text-gray-600">{transaction.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`font-semibold ${transaction.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {transaction.amount > 0 ? '+' : ''}{formatCurrency(transaction.amount)}
                  </p>
                  {transaction.points > 0 && (
                    <p className="text-xs text-yellow-600">+{transaction.points} points</p>
                  )}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default WalletScreen;
