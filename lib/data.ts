export type Product = {
    id: string;
    name: string;
    category: "Transceiver" | "Switch" | "Cable" | "Router";
    price: number;
    image: string;
    rating: number;
    description: string;
    isNew?: boolean;
};

// Helper function to generate products
const generateProducts = (): Product[] => {
    const baseProducts = [
        { name: "QSFP28 100G SR4 Transceiver", category: "Transceiver" as const, basePrice: 24999, rating: 4.8, desc: "High-performance short-reach transceiver" },
        { name: "SFP+ 10G LR Transceiver", category: "Transceiver" as const, basePrice: 7499, rating: 4.5, desc: "Reliable long-reach optical module" },
        { name: "QSFP-DD 400G DR4 Transceiver", category: "Transceiver" as const, basePrice: 107999, rating: 4.7, desc: "Next-generation 400G transceiver" },
        { name: "SFP28 25G SR Transceiver", category: "Transceiver" as const, basePrice: 10799, rating: 4.9, desc: "Cost-effective 25G solution" },
        { name: "QSFP28 100G LR4 Transceiver", category: "Transceiver" as const, basePrice: 49999, rating: 4.6, desc: "Long-reach metro transceiver" },
        { name: "DAC Cable 10G 3m", category: "Cable" as const, basePrice: 2499, rating: 4.8, desc: "Direct attach copper cable" },
        { name: "AOC Cable 40G 10m", category: "Cable" as const, basePrice: 12499, rating: 4.4, desc: "Active optical cable" },
        { name: "48-Port Gigabit Switch", category: "Switch" as const, basePrice: 74999, rating: 4.3, desc: "Enterprise managed switch" },
        { name: "24-Port 10G Switch", category: "Switch" as const, basePrice: 207999, rating: 4.5, desc: "High-performance switch" },
        { name: "Enterprise Router 100G", category: "Router" as const, basePrice: 416499, rating: 4.7, desc: "Carrier-grade router" },
        { name: "QSFP28 100G CWDM4 Transceiver", category: "Transceiver" as const, basePrice: 66499, rating: 4.9, desc: "CWDM4 metro connectivity" },
        { name: "SFP+ 10G ER Transceiver", category: "Transceiver" as const, basePrice: 33299, rating: 4.6, desc: "Extended reach transceiver" },
        { name: "OSFP 800G DR8 Transceiver", category: "Transceiver" as const, basePrice: 249999, rating: 4.8, desc: "Cutting-edge 800G module" },
        { name: "DAC Cable 100G 5m", category: "Cable" as const, basePrice: 8299, rating: 4.7, desc: "High-speed copper cable" },
    ];

    const variants = ["", "Plus", "Pro", "Elite", "Premium", "Advanced"];

    const products: Product[] = [];
    let id = 1;

    // Generate 75 products
    for (let i = 0; i < 75; i++) {
        const baseIndex = i % baseProducts.length;
        const base = baseProducts[baseIndex];
        const variantIndex = Math.floor(i / baseProducts.length);
        const variant = variants[variantIndex] || "";

        const imageIndex = (i % 14) + 1;
        const imagePath = imageIndex === 1 ? "/images/image.png" : `/images/image copy${imageIndex === 2 ? "" : " " + (imageIndex - 1)}.png`;

        const priceVariation = 0.85 + (Math.random() * 0.3); // 85% to 115% of base price
        const price = Math.round(base.basePrice * priceVariation);

        const ratingVariation = -0.2 + (Math.random() * 0.4); // ±0.2 variation
        const rating = Math.round((base.rating + ratingVariation) * 10) / 10;

        products.push({
            id: id.toString(),
            name: `${base.name}${variant ? " " + variant : ""}${variantIndex > 0 ? " Gen" + (variantIndex + 1) : ""}`,
            description: `${base.desc} for modern enterprise applications.`,
            category: base.category,
            price: price,
            image: imagePath,
            rating: Math.max(4.0, Math.min(5.0, rating)),
            isNew: i < 8 ? (i % 3 === 0) : undefined
        });

        id++;
    }

    return products;
};

export const products: Product[] = generateProducts();
