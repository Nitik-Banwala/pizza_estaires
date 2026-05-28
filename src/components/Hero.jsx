"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Show from "./Show";

const LIMIT = 12;
const MIN = 0;
const MAX = 500;

const Hero = () => {
    const [products, setProducts] = useState([]);
    const [categories, setCategories] = useState([]);
    const [showAll, setShowAll] = useState(false);
    const [minVal, setMinVal] = useState(25);
    const [maxVal, setMaxVal] = useState(100);
    const [filterOpen, setFilterOpen] = useState(false);
    const router = useRouter();
    const params = useSearchParams();
    const search = params.get("search") || "";
    const page = Number(params.get("page")) || 1;
    const category = params.get("category") || "All";
    const [activeTag, setActiveTag] = useState(category);

    useEffect(() => {
        setActiveTag(category);
    }, [category]);

    useEffect(() => {
        const getProducts = async () => {
            const res = await fetch(
                `https://dummyjson.com/products/${search
                    ? `search?q=${search}&`
                    : "?"
                }limit=0`
            );
            const data = await res.json();
            setProducts(data.products);
            const uniqueCategories = [
                ...new Set(data.products.map((item) => item.category)),
            ];
            setCategories(uniqueCategories);
        };
        getProducts();
    }, [search]);

    const filteredProducts = products.filter((item) => {
        const matchCategory = activeTag === "All" ? true : item.category === activeTag;
        const matchPrice = item.price >= minVal && item.price <= maxVal;
        return matchCategory && matchPrice;
    });

    const totalPages = Math.ceil(filteredProducts.length / LIMIT);
    const currentProducts = filteredProducts.slice((page - 1) * LIMIT, page * LIMIT);

    const updateURL = (value = search, newPage = 1, newCategory = activeTag) => {
        router.push(`?search=${value}&page=${newPage}&category=${newCategory}`);
    };

    const minPct = ((minVal - MIN) / (MAX - MIN)) * 100;
    const maxPct = ((maxVal - MIN) / (MAX - MIN)) * 100;

    const handleMin = (e) => {
        const v = Math.min(Math.max(Number(e.target.value), MIN), maxVal - 1);
        setMinVal(v);
    };

    const handleMax = (e) => {
        const v = Math.max(Math.min(Number(e.target.value), MAX), minVal + 1);
        setMaxVal(v);
    };

    return (
        <div>
            <div className="max-w-360 mx-auto px-4 pt-50 flex flex-col lg:flex-row gap-10">

                {/* Mobile: Filter toggle button */}
                <div className="lg:hidden flex justify-between items-center">
                    <h1 className="text-[56px] font-medium leading-[130%]">Our Products</h1>
                    <button
                        onClick={() => setFilterOpen(!filterOpen)}
                        className="flex items-center gap-2 border rounded-xl px-4 py-2 text-sm font-medium"
                    >
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <line x1="4" y1="6" x2="20" y2="6" />
                            <line x1="8" y1="12" x2="20" y2="12" />
                            <line x1="12" y1="18" x2="20" y2="18" />
                        </svg>
                        Filters
                    </button>
                </div>

                {/* Sidebar Filter */}
                <div className={`max-w-[250.1px] w-full lg:block ${filterOpen ? "block" : "hidden"}`}>
                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                        Product Type
                    </h3>
                    <div className="flex flex-wrap gap-2.5 mb-3">
                        <button
                            onClick={() => setActiveTag("All")}
                            className={`px-[18px] py-[7px] rounded-full border-[1.5px] text-sm font-medium transition-all
                                ${activeTag === "All" ? "bg-[#657084] border-[#3d3d3d] text-white" : "border-gray-300 text-gray-800 hover:border-gray-500"}`}
                        >
                            All
                        </button>
                        {(showAll ? categories : categories.slice(0, 5)).map((cat) => (
                            <button
                                key={cat}
                                onClick={() => { setActiveTag(cat); updateURL(search, 1, cat); }}
                                className={`px-[18px] py-[7px] rounded-full border-[1.5px] text-sm font-medium transition-all ${activeTag === cat
                                    ? "bg-[#657084] border-[#657084] text-white"
                                    : "border-gray-300 text-[#657084] hover:border-[#657084]"}`}
                            >
                                <span className="capitalize">{cat}</span>
                            </button>
                        ))}
                    </div>
                    {categories.length > 5 && (
                        <button
                            onClick={() => setShowAll(!showAll)}
                            className="text-sm underline text-black mb-8"
                        >
                            {showAll ? "Show Less" : "Show More"}
                        </button>
                    )}
                    <h3 className="text-xl font-bold text-gray-900 mb-4">Price Range</h3>
                    <div className="relative h-[30px] my-5">
                        <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 h-[5px] bg-gray-200 rounded-full" />
                        <div
                            className="absolute top-1/2 -translate-y-1/2 h-[5px] bg-[#555] rounded-full"
                            style={{ left: `${minPct}%`, width: `${maxPct - minPct}%` }}
                        />
                        <input
                            type="range" min={MIN} max={MAX} value={minVal} onChange={handleMin}
                            className="absolute w-full h-full opacity-0 cursor-pointer"
                            style={{ zIndex: minVal > MAX - 10 ? 5 : 3 }}
                        />
                        <input
                            type="range" min={MIN} max={MAX} value={maxVal} onChange={handleMax}
                            className="absolute w-full h-full opacity-0 cursor-pointer"
                            style={{ zIndex: 4 }}
                        />
                        <div
                            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[22px] h-[22px] bg-white border-2 border-gray-400 rounded-[4px] shadow pointer-events-none"
                            style={{ left: `${minPct}%` }}
                        />
                        <div
                            className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-[22px] h-[22px] bg-white border-2 border-gray-400 rounded-[4px] shadow pointer-events-none"
                            style={{ left: `${maxPct}%` }}
                        />
                    </div>
                    <p className="text-sm text-gray-400 mb-2.5 mt-1.5">From</p>
                    <div className="flex items-center gap-2.5">
                        <input
                            type="number" value={minVal} onChange={handleMin}
                            className="flex-1 bg-gray-100 rounded-xl w-25 py-[8.1px] text-[15px] font-semibold text-center outline-none"
                        />
                        <span className="text-sm text-gray-400">To</span>
                        <input
                            type="number" value={maxVal} onChange={handleMax}
                            className="flex-1 bg-gray-100 rounded-xl w-25 py-[8.1px] text-[15px] font-semibold text-center outline-none"
                        />
                    </div>
                </div>

                {/* Main Content */}
                <div className="max-w-278 w-full">
                    {/* Desktop title */}
                    <h1 className="hidden lg:block text-[56px] font-medium leading-[130%]">
                        Our Products
                    </h1>
                    <p className="font-normal text-[#373E4E] text-xl leading-[130%] mt-5 mb-17.5">
                        {filteredProducts.length} Products Showed
                    </p>

                    {/* Search bar */}
                    <div className="max-w-278 flex justify-end">
                        <div className="flex flex-row gap-2 bg-[#F0F1F5] px-3 w-[253.1px] mb-10 py-3 rounded-xl">
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M17 17L21 21" stroke="#141B34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                <path d="M19 11C19 6.58172 15.4183 3 11 3C6.58172 3 3 6.58172 3 11C3 15.4183 6.58172 19 11 19C15.4183 19 19 15.4183 19 11Z" stroke="#141B34" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>
                            <input
                                type="text" placeholder="Search here" value={search}
                                onChange={(e) => updateURL(e.target.value)}
                                className="outline-none placeholder:text-black bg-transparent w-full"
                            />
                        </div>
                    </div>

                    {/* Product Grid */}
                    <div className="flex flex-wrap gap-5 mt-2 justify-center">
                        {currentProducts.map((item) => (
                            <div
                                key={item.id}
                                className="w-full sm:w-[calc(50%-10px)] lg:w-[353.1px] p-5 rounded-2xl duration-500 cursor-pointer hover:shadow-[0px_4px_20px_0px_#0000001A]"
                            >
                                <img
                                    src={item.images[0]} alt={item.title}
                                    className="w-full h-[250.1px] object-cover bg-[#E0E5EB] rounded-2xl"
                                />
                                <h2 className="text-lg flex w-full justify-between font-medium mt-4 leading-[130%]">
                                    {item.title}
                                    <svg width="76" height="24" viewBox="0 0 76 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <rect width="76" height="24" rx="6" fill="#FF7F00" />
                                        <path d="M17.1504 6.29616L18.3236 8.66196C18.4836 8.99129 18.9102 9.30717 19.2702 9.36766L21.3966 9.72387C22.7565 9.95239 23.0765 10.9471 22.0966 11.9284L20.4434 13.5952C20.1634 13.8774 20.0102 14.4218 20.0968 14.8117L20.5701 16.875C20.9434 18.5082 20.0834 19.14 18.6503 18.2864L16.6572 17.0968C16.2972 16.8818 15.704 16.8818 15.3373 17.0968L13.3442 18.2864C11.9177 19.14 11.0511 18.5015 11.4244 16.875L11.8977 14.8117C11.9844 14.4218 11.831 13.8774 11.5511 13.5952L9.89792 11.9284C8.9247 10.9471 9.238 9.95239 10.5978 9.72387L12.7243 9.36766C13.0776 9.30717 13.5042 8.99129 13.6642 8.66196L14.8374 6.29616C15.4773 5.01245 16.5172 5.01245 17.1504 6.29616Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M28.8372 14.176V13.144L32.8692 7.36H34.5252V12.988H35.6412V14.176H34.5252V16H33.1812V14.176H28.8372ZM33.2412 8.752L30.4092 12.988H33.2412V8.752ZM37.5067 16.084C37.2587 16.084 37.0507 16 36.8827 15.832C36.7147 15.664 36.6307 15.456 36.6307 15.208C36.6307 14.96 36.7147 14.752 36.8827 14.584C37.0507 14.416 37.2587 14.332 37.5067 14.332C37.7467 14.332 37.9507 14.416 38.1187 14.584C38.2867 14.752 38.3707 14.96 38.3707 15.208C38.3707 15.456 38.2867 15.664 38.1187 15.832C37.9507 16 37.7467 16.084 37.5067 16.084ZM41.1452 11.428C40.3132 11.012 39.8972 10.356 39.8972 9.46C39.8972 9.028 40.0052 8.632 40.2212 8.272C40.4372 7.912 40.7612 7.628 41.1932 7.42C41.6252 7.204 42.1532 7.096 42.7772 7.096C43.3932 7.096 43.9172 7.204 44.3492 7.42C44.7892 7.628 45.1172 7.912 45.3332 8.272C45.5492 8.632 45.6572 9.028 45.6572 9.46C45.6572 9.908 45.5412 10.304 45.3092 10.648C45.0852 10.984 44.7852 11.244 44.4092 11.428C44.8652 11.596 45.2252 11.872 45.4892 12.256C45.7532 12.632 45.8852 13.076 45.8852 13.588C45.8852 14.108 45.7532 14.568 45.4892 14.968C45.2252 15.368 44.8572 15.676 44.3852 15.892C43.9132 16.108 43.3772 16.216 42.7772 16.216C42.1772 16.216 41.6412 16.108 41.1692 15.892C40.7052 15.676 40.3412 15.368 40.0772 14.968C39.8132 14.568 39.6812 14.108 39.6812 13.588C39.6812 13.068 39.8132 12.62 40.0772 12.244C40.3412 11.868 40.6972 11.596 41.1452 11.428ZM44.3492 9.628C44.3492 9.18 44.2092 8.836 43.9292 8.596C43.6492 8.356 43.2652 8.236 42.7772 8.236C42.2972 8.236 41.9172 8.356 41.6372 8.596C41.3572 8.836 41.2172 9.184 41.2172 9.64C41.2172 10.04 41.3612 10.368 41.6492 10.624C41.9452 10.872 42.3212 10.996 42.7772 10.996C43.2332 10.996 43.6092 10.868 43.9052 10.612C44.2012 10.356 44.3492 10.028 44.3492 9.628ZM42.7772 12.028C42.2492 12.028 41.8172 12.16 41.4812 12.424C41.1532 12.68 40.9892 13.052 40.9892 13.54C40.9892 13.996 41.1492 14.368 41.4692 14.656C41.7892 14.936 42.2252 15.076 42.7772 15.076C43.3212 15.076 43.7492 14.932 44.0612 14.644C44.3812 14.356 44.5412 13.988 44.5412 13.54C44.5412 13.06 44.3772 12.688 44.0492 12.424C43.7292 12.16 43.3052 12.028 42.7772 12.028Z" fill="white" />
                                        <path d="M49.7116 17.86C49.0716 17.2333 48.5716 16.4367 48.2116 15.47C47.8582 14.5033 47.6816 13.46 47.6816 12.34C47.6816 11.1933 47.8682 10.1233 48.2416 9.13C48.6216 8.13 49.1616 7.30667 49.8616 6.66H50.8116V6.75C50.0649 7.45 49.5016 8.29333 49.1216 9.28C48.7482 10.26 48.5616 11.28 48.5616 12.34C48.5616 13.3733 48.7382 14.36 49.0916 15.3C49.4516 16.24 49.9749 17.0633 50.6616 17.77V17.86H49.7116ZM51.6526 15.27C52.4992 14.59 53.1626 14.0333 53.6426 13.6C54.1226 13.16 54.5259 12.7033 54.8526 12.23C55.1859 11.75 55.3526 11.28 55.3526 10.82C55.3526 10.3867 55.2459 10.0467 55.0326 9.8C54.8259 9.54667 54.4892 9.42 54.0226 9.42C53.5692 9.42 53.2159 9.56333 52.9626 9.85C52.7159 10.13 52.5826 10.5067 52.5626 10.98H51.6826C51.7092 10.2333 51.9359 9.65667 52.3626 9.25C52.7892 8.84333 53.3392 8.64 54.0126 8.64C54.6992 8.64 55.2426 8.83 55.6426 9.21C56.0492 9.59 56.2526 10.1133 56.2526 10.78C56.2526 11.3333 56.0859 11.8733 55.7526 12.4C55.4259 12.92 55.0526 13.38 54.6326 13.78C54.2126 14.1733 53.6759 14.6333 53.0226 15.16H56.4626V15.92H51.6526V15.27ZM62.1245 9.56H58.6145V11.84C58.7679 11.6267 58.9945 11.4533 59.2945 11.32C59.5945 11.18 59.9179 11.11 60.2645 11.11C60.8179 11.11 61.2679 11.2267 61.6145 11.46C61.9612 11.6867 62.2079 11.9833 62.3545 12.35C62.5079 12.71 62.5845 13.0933 62.5845 13.5C62.5845 13.98 62.4945 14.41 62.3145 14.79C62.1345 15.17 61.8579 15.47 61.4845 15.69C61.1179 15.91 60.6612 16.02 60.1145 16.02C59.4145 16.02 58.8479 15.84 58.4145 15.48C57.9812 15.12 57.7179 14.64 57.6245 14.04H58.5145C58.6012 14.42 58.7845 14.7167 59.0645 14.93C59.3445 15.1433 59.6979 15.25 60.1245 15.25C60.6512 15.25 61.0479 15.0933 61.3145 14.78C61.5812 14.46 61.7145 14.04 61.7145 13.52C61.7145 13 61.5812 12.6 61.3145 12.32C61.0479 12.0333 60.6545 11.89 60.1345 11.89C59.7812 11.89 59.4712 11.9767 59.2045 12.15C58.9445 12.3167 58.7545 12.5467 58.6345 12.84H57.7745V8.76H62.1245V9.56ZM63.6538 17.86V17.77C64.3405 17.0633 64.8605 16.24 65.2138 15.3C65.5738 14.36 65.7538 13.3733 65.7538 12.34C65.7538 11.28 65.5638 10.26 65.1838 9.28C64.8105 8.29333 64.2505 7.45 63.5038 6.75V6.66H64.4538C65.1538 7.30667 65.6905 8.13 66.0638 9.13C66.4438 10.1233 66.6338 11.1933 66.6338 12.34C66.6338 13.46 66.4538 14.5033 66.0938 15.47C65.7405 16.4367 65.2438 17.2333 64.6038 17.86H63.6538Z" fill="white" fillOpacity="0.8" />
                                    </svg>
                                </h2>
                                <p className="mt-2 flex flex-row text-[#222631] font-normal text-sm gap-1">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M3.22611 14.1828L2.22314 8.19984C2.07149 7.29523 1.99567 6.84293 2.23847 6.54647C2.48128 6.25 2.92754 6.25 3.82006 6.25H16.1774C17.0699 6.25 17.5161 6.25 17.7589 6.54647C18.0017 6.84293 17.9259 7.29523 17.7743 8.19984L16.7713 14.1828C16.4389 16.1659 16.2726 17.1574 15.5939 17.7454C14.9154 18.3333 13.937 18.3333 11.9805 18.3333H8.01688C6.06033 18.3333 5.08206 18.3333 4.40341 17.7454C3.72476 17.1574 3.55854 16.1659 3.22611 14.1828Z" stroke="#222631" />
                                        <path d="M14.5846 6.25002C14.5846 3.71871 12.5326 1.66669 10.0013 1.66669C7.46999 1.66669 5.41797 3.71871 5.41797 6.25002" stroke="#222631" />
                                    </svg>
                                    {item.price}
                                </p>
                                <p className="mt-4 text-sm font-normal text-[#4E5669]">
                                    Category - {item.category}
                                </p>
                            </div>
                        ))}
                    </div>

                    {/* Pagination */}
                    <div className="flex justify-center items-center gap-5 mt-10">
                        <button
                            disabled={page === 1}
                            onClick={() => updateURL(search, page - 1)}
                            className="px-5 py-2 bg-black text-white rounded-xl disabled:opacity-50"
                        >
                            Prev
                        </button>
                        <p>{page} / {totalPages}</p>
                        <button
                            disabled={page === totalPages}
                            onClick={() => updateURL(search, page + 1)}
                            className="px-5 py-2 bg-black text-white rounded-xl disabled:opacity-50"
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
            <Show />
        </div>
    );
};

export default Hero;