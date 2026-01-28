'use client';

import Image from 'next/image';
import { useState } from 'react';

import { HeartIcon } from 'lucide-react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardHeader,
  CardDescription,
  CardTitle,
  CardFooter,
  CardContent,
} from '@/components/ui/card';

import { cn } from '@/lib/utils';
import { Product } from '@/types/typeProduct';
import WishlistButton from './WishlistButton';

const CardProductDemo = ({
  product,
  onRemove,
}: {
  product: Product;
  onRemove?: (productId: number) => void;
}) => {
  return (
    <Card className="max-w-md rounded-xl overflow-hidden shadow-lg pt-0 dark:bg-gray-800">
      {/* Image / hero */}

      <div className="relative bg-gradient-to-r from-neutral-600 to-violet-300 ">
        <Link href={`/products/${product?.slug}`}>
          <div className="flex h-60 items-center justify-center  overflow-hidden">
            <Image
              src={
                product?.product_card_image?.formats?.thumbnail?.url ||
                product?.image[0]?.formats?.medium?.url ||
                '/fallback-image.png'
              }
              alt={product?.name}
              style={{ objectFit: 'cover' }}
              className=" dark:filter"
              width={250}
              height={220}
              priority={false}
            />
          </div>
        </Link>
        <WishlistButton
          product={product}
          onRemove={onRemove}
          className="absolute top-4 right-4 z-20"
        />
      </div>

      <CardHeader className="pb-6 ">
        <CardTitle>
          <Link href={`/products/${product?.slug}`}>{product.name.slice(0, 30)}...</Link>
        </CardTitle>
        <CardDescription className="flex items-center gap-2 justify-between mt-5">
          <Badge
            variant="outline"
            className="rounded-sm dark:border-gray-100 dark:text-gray-100"
          >
            Pack Size: 12
          </Badge>
          <Badge
            variant="outline"
            className="rounded-sm border-green-600 text-green-600"
          >
            ${product?.price} USD
          </Badge>
        </CardDescription>
      </CardHeader>

      <CardContent>
        <p>{product.name}</p>
      </CardContent>
    </Card>
  );
};

export default CardProductDemo;
