"use client";

import Image from "next/image";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Product } from "@/lib/data";
import { cn } from "@/lib/utils";

interface ProductCardProps {
    product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
    return (
        <Card className="group relative h-full overflow-hidden rounded-lg border border-neutral-200 bg-white text-neutral-900 transition-all duration-300 hover:shadow-lg hover:border-neutral-300">
            {/* Badges */}
            <div className="absolute left-3 top-3 z-10 flex flex-col gap-2">
                {product.isNew && (
                    <span className="inline-flex items-center rounded-md bg-neutral-900 px-2 py-1 text-xs font-medium text-white">
                        New
                    </span>
                )}
            </div>

            {/* Wishlist Button */}
            <button className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-neutral-400 backdrop-blur-sm transition-colors hover:bg-white hover:text-red-500 cursor-pointer shadow-sm">
                <Heart className="h-4 w-4" />
            </button>

            {/* Image Area */}
            <div className="relative aspect-square w-full overflow-hidden bg-neutral-50 p-6">
                <Image
                    src={product.image}
                    alt={product.name}
                    width={400}
                    height={400}
                    className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
            </div>

            {/* Content */}
            <CardContent className="p-4">
                <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                        <p className="text-xs font-medium text-neutral-500 uppercase tracking-wide">{product.category}</p>
                        <h3 className="mt-1 font-semibold text-base leading-tight group-hover:text-neutral-600 transition-colors cursor-pointer line-clamp-2">{product.name}</h3>
                    </div>
                </div>

                <div className="mt-2 flex items-center gap-1 text-amber-500">
                    <Star className="h-3 w-3 fill-current" />
                    <span className="text-xs font-medium text-neutral-600">{product.rating}</span>
                </div>

                <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-neutral-900">₹{product.price.toLocaleString('en-IN')}</span>
                    <Button
                        size="sm"
                        className="h-9 rounded-full bg-neutral-900 hover:bg-neutral-800 text-white cursor-pointer px-4"
                    >
                        <ShoppingCart className="h-4 w-4 mr-1.5" />
                        Add
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}
