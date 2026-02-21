// src/app/allorders/page.tsx
import { Metadata } from 'next';
import getMyToken from '@/utilities/GetMyToken';

export const metadata: Metadata = {
  title: 'Fresh Cart Orders',
  description: 'E-Commerce App For Shopping.',
};

// TypeScript types (optional)
interface Product {
  productId: string;
  name: string;
  quantity: number;
}

interface Order {
  _id: string;
  status: string;
  totalPrice: number;
  createdAt: string;
  products?: Product[];
}

export default async function OrdersPage() {
  let orders: Order[] = [];

  try {
    const token = await getMyToken();
    if (!token) throw new Error('Login To View Orders');

    const res = await fetch(
      'https://ecommerce.routemisr.com/api/v1/orders/user/6407cf6f515bdcf347c09f17',
      {
        headers: { token: token as string },
      }
    );

    if (!res.ok) throw new Error('Failed to fetch orders');

    orders = await res.json();
  } catch (err: any) {
    return <div className="p-8 text-center text-red-600">{err.message}</div>;
  }

  if (!orders.length) {
    return <div className="p-8 text-center">No orders found.</div>;
  }

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Your Orders</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {orders.map((order) => (
          <div
            key={order._id}
            className="border p-4 rounded shadow hover:shadow-lg transition"
          >
            <h2 className="font-semibold mb-2">Order ID: {order._id}</h2>
            <p>
              Status: <span className="font-medium">{order.status}</span>
            </p>
            <p>
              Total: <span className="font-medium">${order.totalPrice}</span>
            </p>
            <p>Items:</p>
            <ul className="list-disc pl-5">
              {order.products?.length ? (
                order.products.map((item) => (
                  <li key={item.productId}>
                    {item.name} x {item.quantity}
                  </li>
                ))
              ) : (
                <li>No items</li>
              )}
            </ul>
            <p className="mt-2 text-sm text-gray-500">
              Ordered on: {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}