"use client";

import { useEffect, useState } from "react";
import { Search, SlidersHorizontal, ArrowUpDown, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";

interface FilterBarProps {
    categories: string[];
    selectedCategory: string | null;
    onSelectCategory: (category: string | null) => void;
    onSearch: (query: string) => void;
    onSort: () => void;
    totalProducts: number;
}

export function FilterBar({
    categories,
    selectedCategory,
    onSelectCategory,
    onSearch,
    onSort,
    totalProducts,
}: FilterBarProps) {
    const [isScrolled, setIsScrolled] = useState(false);
    const [showMobileSearch, setShowMobileSearch] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <div
            className={cn(
                "sticky top-0 z-40 w-full transition-all duration-300 border-b",
                isScrolled
                    ? "bg-white/95 backdrop-blur-md shadow-sm border-neutral-200"
                    : "bg-white border-neutral-100"
            )}
        >
            <div className="container mx-auto px-4">
                <div className="flex flex-col gap-4 py-4 md:flex-row md:items-center md:justify-between">

                    {/* Mobile Search Toggle & Title */}
                    <div className="flex items-center justify-between md:hidden">
                        <span className="text-sm font-medium text-neutral-500">
                            {selectedCategory || "All Products"} ({totalProducts})
                        </span>
                        <Button variant="ghost" size="sm" onClick={() => setShowMobileSearch(!showMobileSearch)}>
                            <Search className="h-4 w-4" />
                        </Button>
                    </div>

                    {/* Categories - Horizontal Scroll */}
                    <ScrollArea className="w-full whitespace-nowrap md:w-auto pb-2 md:pb-0">
                        <div className="flex w-max space-x-2">
                            <Button
                                variant={selectedCategory === null ? "default" : "outline"}
                                size="sm"
                                onClick={() => onSelectCategory(null)}
                                className={cn(
                                    "rounded-full transition-all",
                                    selectedCategory === null
                                        ? "bg-neutral-900 text-white hover:bg-neutral-800"
                                        : "border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900"
                                )}
                            >
                                All
                            </Button>
                            {categories.map((category) => (
                                <Button
                                    key={category}
                                    variant={selectedCategory === category ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => onSelectCategory(category)}
                                    className={cn(
                                        "rounded-full transition-all",
                                        selectedCategory === category
                                            ? "bg-neutral-900 text-white hover:bg-neutral-800"
                                            : "border-neutral-200 text-neutral-600 hover:border-neutral-300 hover:text-neutral-900"
                                    )}
                                >
                                    {category}
                                </Button>
                            ))}
                        </div>
                        <ScrollBar orientation="horizontal" className="invisible" />
                    </ScrollArea>

                    {/* Search & Sort Actions */}
                    <div className={cn("hidden md:flex items-center gap-2", showMobileSearch && "flex w-full")}>
                        {/* Mobile Filter Sheet */}
                        <Sheet>
                            <SheetTrigger asChild>
                                <Button variant="outline" size="icon" className="md:hidden border-neutral-300 bg-white text-neutral-700 cursor-pointer">
                                    <SlidersHorizontal className="h-4 w-4" />
                                </Button>
                            </SheetTrigger>
                            <SheetContent side="left" className="bg-white border-r-neutral-200">
                                <SheetHeader>
                                    <SheetTitle>Filters</SheetTitle>
                                    <SheetDescription>Refine your product search.</SheetDescription>
                                </SheetHeader>
                                <div className="mt-8 space-y-4">
                                    <h4 className="text-sm font-medium text-neutral-500">Categories</h4>
                                    <div className="flex flex-wrap gap-2">
                                        <Badge
                                            className={cn("cursor-pointer", selectedCategory === null ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200")}
                                            onClick={() => onSelectCategory(null)}
                                        >
                                            All
                                        </Badge>
                                        {categories.map(cat => (
                                            <Badge
                                                key={cat}
                                                className={cn("cursor-pointer", selectedCategory === cat ? "bg-neutral-900 text-white" : "bg-neutral-100 text-neutral-700 hover:bg-neutral-200")}
                                                onClick={() => onSelectCategory(cat)}
                                            >
                                                {cat}
                                            </Badge>
                                        ))}
                                    </div>
                                </div>
                            </SheetContent>
                        </Sheet>

                        {/* Search */}
                        <div className="relative flex-1 md:w-64">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-neutral-400 transition-colors" />
                            <Input
                                placeholder="Search products..."
                                className="pl-9 bg-neutral-50 border-neutral-200 text-neutral-900 placeholder:text-neutral-400 focus-visible:ring-neutral-900 focus-visible:border-neutral-900 transition-all rounded-full h-9 text-sm"
                                onChange={(e) => onSearch(e.target.value)}
                            />
                        </div>

                        {/* Sort Dropdown */}
                        <Button
                            variant="ghost"
                            size="icon"
                            className="text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 cursor-pointer"
                            onClick={onSort}
                            title="Toggle Sort Price"
                        >
                            <ArrowUpDown className="h-4 w-4" />
                        </Button>

                    </div>
                </div>
            </div>
        </div>
    );
}
