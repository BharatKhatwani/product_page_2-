"use client";

import { useState, useMemo } from "react";
import { products } from "@/lib/data";
import { ProductCard } from "@/components/ProductCard";
import { FilterBar } from "@/components/FilterBar";
import { Button } from "@/components/ui/button";

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");

  const categories = Array.from(new Set(products.map((p) => p.category)));

  const filteredProducts = useMemo(() => {
    return products
      .filter((product) => {
        const matchesCategory = selectedCategory ? product.category === selectedCategory : true;
        const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          product.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
      })
      .sort((a, b) => {
        if (sortBy === "price_asc") return a.price - b.price;
        if (sortBy === "price_desc") return b.price - a.price;
        return 0;
      });
  }, [selectedCategory, searchQuery, sortBy]);

  const toggleSort = () => {
    setSortBy(current => current === "price_asc" ? "price_desc" : "price_asc");
  };

  return (
    <div className="min-h-screen bg-neutral-50">

      {/* Filter Bar */}
      <FilterBar
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        onSearch={setSearchQuery}
        onSort={toggleSort}
        totalProducts={filteredProducts.length}
      />

      {/* Main Grid */}
      <main className="container mx-auto px-4 py-8 lg:py-12">
        <div className="flex items-end justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-neutral-900">
              {selectedCategory || "All Products"}
            </h1>
            <p className="text-sm text-neutral-500 mt-1">{filteredProducts.length} items available</p>
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="h-16 w-16 rounded-full bg-neutral-100 flex items-center justify-center mb-4">
              <svg className="h-8 w-8 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-neutral-900">No products found</h3>
            <p className="text-neutral-500 mt-2 max-w-md mx-auto">
              We couldn&apos;t find any products matching your search. Try adjusting your filters.
            </p>
            <Button
              variant="link"
              onClick={() => { setSearchQuery(""); setSelectedCategory(null); }}
              className="mt-4 text-neutral-900 hover:text-neutral-700 cursor-pointer"
            >
              Clear all filters
            </Button>
          </div>
        )}

        {/* Load More */}
        {filteredProducts.length > 8 && (
          <div className="mt-16 flex justify-center">
            <Button variant="outline" size="lg" className="border-neutral-300 bg-white text-neutral-900 hover:bg-neutral-50 px-8 rounded-full cursor-pointer">
              Load More Products
            </Button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-neutral-200 py-8 mt-24">
        <div className="container mx-auto px-4 text-center text-neutral-500 text-sm">
          <p>&copy; 2026 Product Showcase. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
