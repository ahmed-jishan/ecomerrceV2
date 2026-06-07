'use client';

import React from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { CheckCircle, Package, Home, ShoppingBag } from 'lucide-react';
import Button from '@/components/ui/Button';

export default function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('orderId');

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 10, delay: 0.2 }}
          className="w-24 h-24 mx-auto mb-6 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center"
        >
          <CheckCircle className="w-12 h-12 text-green-600" />
        </motion.div>

        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
          Order Placed Successfully!
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-2">
          Thank you for your purchase. Your order has been received and is being processed.
        </p>
        {orderId && (
          <p className="text-lg font-medium text-primary-600 mb-8">
            Order ID: {orderId}
          </p>
        )}

        <div className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-6 mb-8 text-left">
          <div className="flex items-start gap-4">
            <Package className="w-6 h-6 text-primary-600 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white">What happens next?</h3>
              <ul className="mt-2 space-y-2 text-sm text-gray-600 dark:text-gray-400">
                <li>• You will receive an order confirmation email shortly</li>
                <li>• We will process and ship your order within 1-2 business days</li>
                <li>• You will receive tracking information once your order ships</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/shop">
            <Button size="lg" leftIcon={<ShoppingBag className="w-5 h-5" />}>
              Continue Shopping
            </Button>
          </Link>
          <Link href="/">
            <Button variant="outline" size="lg" leftIcon={<Home className="w-5 h-5" />}>
              Back to Home
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
