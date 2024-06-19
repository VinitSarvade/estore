import { cookies } from 'next/headers';

import { Prisma } from '@prisma/client';

import { createClient } from '@/lib/supabase/server-client';
import { prisma } from '@estore/prisma';

import { AuthError } from '../auth/actions';

export async function getOrders(): Promise<
  | {
      orders: Prisma.OrderGetPayload<{ include: { OrderItems: true } }>[];
    }
  | { error: AuthError }
> {
  const cookieStore = cookies();
  const supabase = createClient(cookieStore);

  const { error, data } = await supabase.auth.getUser();

  if (error) {
    return {
      error: {
        message: error.message,
        statusCode: error.status,
        code: error.code,
      },
    };
  }

  const orders = await prisma.order.findMany({
    where: {
      userId: data.user.id,
    },
    include: {
      OrderItems: true,
    },
    orderBy: {
      createdAt: 'desc',
    },
  });

  return { orders };
}
