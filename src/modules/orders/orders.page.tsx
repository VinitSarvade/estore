import { formatCurrency } from '@/lib/utils/format';

import { getOrders } from './data';

export default async function OrdersPage() {
  const result = await getOrders();

  if ('error' in result) {
    return (
      <div className="container mt-5">
        <h1 className="text-2xl font-bold uppercase">My Orders</h1>
        <p className="text-red-500">{result.error.message}</p>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1 className="text-2xl font-bold uppercase">My Orders</h1>

      {result.orders.length === 0 && (
        <p className="mt-5">You have no orders yet.</p>
      )}

      <ul className="mt-5 flex flex-col gap-4">
        {result.orders.map((order) => (
          <li key={order.id} className="flex justify-between border-b pb-4">
            <div>
              <p className="font-medium">
                {order.createdAt.toLocaleDateString('en-US')}
              </p>
              <p className="text-sm capitalize">{order.status.toLowerCase()}</p>
            </div>
            <div className="text-right">
              <p className="font-medium">
                {formatCurrency(
                  order.OrderItems.reduce(
                    (sum, item) => sum + item.subtotal,
                    0,
                  ),
                )}
              </p>
              <p className="text-sm">
                Items:{' '}
                {order.OrderItems.reduce((sum, item) => sum + item.quantity, 0)}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
