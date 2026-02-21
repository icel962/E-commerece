// utilities/getUserOrders.ts
'use server';
import getMyToken from "@/utilities/GetMyToken";

export default async function getUserOrders() {
  const token = await getMyToken();
  if (!token) {
    throw new Error('Login To View Orders');
  }

  const response = await fetch(
    'https://ecommerce.routemisr.com/api/v1/orders/user/6407cf6f515bdcf347c09f17',
    {
      headers: { token: token as string }
    }
  );

  if (!response.ok) {
    throw new Error('Failed to fetch orders');
  }

  const data = await response.json();
  return data; // usually an array of orders
}