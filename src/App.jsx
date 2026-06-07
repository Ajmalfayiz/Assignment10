import "./App.css";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import ProductList from "./Components/ProductList";

function App() {
    const products = [
        {
            id: 1,
            name: "Apple iPhone 17 Pro",
            price: 139999,
            category: "Mobile",
            rating: 4.8,
            qty: 1,
            image:
                "https://m.media-amazon.com/images/I/618vU2qKXQL._AC_UF1000,1000_QL80_.jpg",
        },

        {
            id: 2,
            name: "Men's Casual Shirt",
            price: 5999,
            category: "Fashion",
            rating: 4.3,
            qty: 1,
            image:
                "https://thehouseofrare.com/cdn/shop/files/RR269433-00223.webp?v=1769583325&width=3840",
        },
        {
            id: 3,
            name: "Samsung Galaxy S24 ",
            price: 75999,
            category: "Mobile",
            rating: 4.5,
            qty: 1,
            image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcR7CcAjOwScLtqwozQ_PHn0JligXSyGNWaILmD27MJj1bq3oe7R1DQbsTQdC6nJkIuXruMSzxqwpsRcM9QBqBv-b0-WBGkN",
        },
        {
            id: 4,
            name: "Men formal pants",
            price: 900,
            category: "Fashion",
            rating: 4.3,
            qty: 1,
            image: "https://www.sainly.com/cdn/shop/products/sainly-apparel-accessories-26-men-pants-office-casual-straight-suit-pants-men-office-trousers-men-s-formal-pants-men-s-dress-party-club-dress-pants-collection-men-pants-office-casual.png?v=1663244646",
        },
        {
            id: 5,
            name: "Apple AirPods Max 2",
            price: 67900,
            category: "Accessories",
            rating: 4.5,
            qty: 1,
            image:
                "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQzDMzFUCxWicWWs5hnkrjdWsP0Sy6shtUeFXXTOA9seVsAaJSLeS-c3fGV4NH6lrhwppSV_uD_slM7_NwpJm-jaZJ7HSk3oMPv65nY4foEaOagukNGoQ0u",
        },
        {
            id: 6,
            name: "Titan Men  Analog Watch",
            price: 257895,
            category: "Watches",
            rating: 4.9,
            qty: 1,
            image: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRpsKum69JQjy9enTJ-2E47OhDGwCIBEckpW9krWrUxC7pezJTFnn_6eN618lb8oDBxxvVUFn-lIYFuC347iUowWGpWcl-Gng",
        },
        {
            id: 7,
            name: "Saint  Shoulder Bag",
            price: 333490,
            category: "Fashion",
            rating: 4.5,
            qty: 1,
            image:
                "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcThr97xFBxPkjcoiI6ttIlMNYJ7UH-fCNzOoHrUtM_4g_UA8TT5e4nfqtX_pZv_RlJztYHH-bLBJHDhmJNfuHVMe2-ElcY_x6ynAYmnu7CWIE5zx92alM31",
        },
        {
            id: 8,
            name: "Dell Inspiron Laptop",
            price: 54999,
            category: "Computers",
            rating: 4.4,
            qty: 1,
            image: "https://m.media-amazon.com/images/I/717WZ7WriwL._SX522_.jpg",
        },
        {
            id: 9,
            name: "Google Pixel 10 5G",
            price: 66660,
            category: "Mobile",
            rating: 4.5,
            qty: 1,
            image:
                "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcQVHKh04Muw3ZBjokE24dFfv1VvF3SFAkW6Dq_85vAsKcnF-NC_c74vN7CNBGRvT_soFZe6YZJrZjJEMXdM0AMWBik6o1S7ROh1v58q-ybrZPO8ZsFt7lxrJVg",
        },

        {
            id: 10,
            name: " Ergonomic  Office Chair",
            price: 9499,
            category: "Furniture",
            rating: 4.2,
            qty: 1,
            image:
                "https://cdn.thewirecutter.com/wp-content/media/2026/01/BEST-OFFICE-CHAIRS-2048px-08741.jpg?width=2048&quality=60&crop=2048:2048&auto=webp",
        },
        {
            id: 11,
            name: " Philips Coffee Maker",
            price: 2599,
            category: "Appliances",
            rating: 4.5,
            qty: 1,
            image:
                "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQM7OoFUT-5si0xLO4zL-jENHtxVwlukvG5Ue6y5_lFmMSKZiAn-cntE-h0g4nvr2aPAv_itn-eBoLPqGIF41B3j1vkD6bxbZdGtpQtuNv33Eef18qfUv51xA",
        },
        {
            id: 12,
            name: " Adidas Running Shoes",
            price: 17999,
            category: "Fashion",
            rating: 4.6,
            qty: 1,
            image:
                "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcSHwZ28WTOoXx1rLepo6zRuUlOGHjCdtR4sGy3yO1MGZr8pnTEv11hwI6501WthkmhaG5InjDMp2NxLGN0W9O0XPEu5dSNwrarLvaXo56swrFdC8-9_tySKgw",
        },
    ];
    return (
        <>
            <Header />
            <hr />
            <ProductList products={products} />
            <hr/>
            <Footer />

        </>
    );
}

export default App;
