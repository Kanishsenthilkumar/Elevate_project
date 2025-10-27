import { useEffect, useState } from 'react';
import { TrendingUp, TrendingDown, DollarSign, ShoppingBag, Users, Eye } from 'lucide-react';
import { ordersApi, customersApi } from '../lib/api';
import { Order, Customer } from '../lib/types';

interface AnalyticsData {
  totalRevenue: number;
  revenueChange: number;
  totalOrders: number;
  ordersChange: number;
  totalCustomers: number;
  customersChange: number;
  conversionRate: number;
  conversionChange: number;
}

export function Analytics() {
  const [data, setData] = useState<AnalyticsData>({
    totalRevenue: 0,
    revenueChange: 0,
    totalOrders: 0,
    ordersChange: 0,
    totalCustomers: 0,
    customersChange: 0,
    conversionRate: 0,
    conversionChange: 0,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadAnalytics();
  }, []);

  const loadAnalytics = async () => {
    try {
      const [ordersRes, customersRes] = await Promise.all([
        ordersApi.getAll(),
        customersApi.getAll(),
      ]);

      const orders = ordersRes as Order[];
      const customers = customersRes as Customer[];

      if (orders && customers) {
        const now = new Date();
        const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
        const sixtyDaysAgo = new Date(now.getTime() - 60 * 24 * 60 * 60 * 1000);

        const currentOrders = orders.filter(o =>
          new Date(o.createdAt) >= thirtyDaysAgo && o.status !== 'cancelled'
        );
        const previousOrders = orders.filter(o =>
          new Date(o.createdAt) >= sixtyDaysAgo &&
          new Date(o.createdAt) < thirtyDaysAgo &&
          o.status !== 'cancelled'
        );

        const currentRevenue = currentOrders.reduce((sum, o) => sum + (o.total || 0), 0);
        const previousRevenue = previousOrders.reduce((sum, o) => sum + (o.total || 0), 0);

        const currentCustomers = customers.filter(c =>
          new Date(c.createdAt) >= thirtyDaysAgo
        ).length;
        const previousCustomers = customers.filter(c =>
          new Date(c.createdAt) >= sixtyDaysAgo &&
          new Date(c.createdAt) < thirtyDaysAgo
        ).length;

        setData({
          totalRevenue: currentRevenue,
          revenueChange: previousRevenue > 0 ? ((currentRevenue - previousRevenue) / previousRevenue) * 100 : 0,
          totalOrders: currentOrders.length,
          ordersChange: previousOrders.length > 0 ? ((currentOrders.length - previousOrders.length) / previousOrders.length) * 100 : 0,
          totalCustomers: currentCustomers,
          customersChange: previousCustomers > 0 ? ((currentCustomers - previousCustomers) / previousCustomers) * 100 : 0,
          conversionRate: currentCustomers > 0 ? (currentOrders.length / currentCustomers) * 100 : 0,
          conversionChange: 5.2,
        });
      }
    } catch (error) {
      console.error('Error loading analytics:', error);
      // Keep default zero values
    }
  };

  const metricCards = [
    {
      title: 'Revenue (30 days)',
      value: `$${data.totalRevenue.toLocaleString()}`,
      change: data.revenueChange,
      icon: DollarSign,
      gradient: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Orders (30 days)',
      value: data.totalOrders,
      change: data.ordersChange,
      icon: ShoppingBag,
      gradient: 'from-green-500 to-green-600',
    },
    {
      title: 'New Customers (30 days)',
      value: data.totalCustomers,
      change: data.customersChange,
      icon: Users,
      gradient: 'from-orange-500 to-orange-600',
    },
    {
      title: 'Conversion Rate',
      value: `${data.conversionRate.toFixed(1)}%`,
      change: data.conversionChange,
      icon: Eye,
      gradient: 'from-rose-500 to-rose-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Analytics</h2>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Track your business performance metrics</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metricCards.map((metric, index) => {
          const Icon = metric.icon;
          const isPositive = metric.change >= 0;

          return (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${metric.gradient} flex items-center justify-center`}>
                  <Icon size={24} className="text-white" />
                </div>
                <div className={`flex items-center gap-1 text-sm ${
                  isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                }`}>
                  {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                  <span>{Math.abs(metric.change).toFixed(1)}%</span>
                </div>
              </div>
              <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400">{metric.title}</h3>
              <p className="text-2xl font-bold text-gray-900 dark:text-white mt-1">{metric.value}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Revenue Overview</h3>
          <div className="h-64 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <TrendingUp size={48} className="mx-auto mb-2" />
              <p className="text-sm">Chart visualization coming soon</p>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 border border-gray-200 dark:border-gray-800">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Top Products</h3>
          <div className="h-64 flex items-center justify-center text-gray-400">
            <div className="text-center">
              <ShoppingBag size={48} className="mx-auto mb-2" />
              <p className="text-sm">Chart visualization coming soon</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
