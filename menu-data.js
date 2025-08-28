// Menu Data for Desi Pizza House
const menuData = [
    // Desi Special Pizzas
    {
        id: 1,
        name: "Chicken Karahi Pizza",
        description: "Authentic karahi chicken with bell peppers, onions, and traditional spices on pizza base",
        price: 1299,
        category: "desi-special",
        isPopular: true,
        emoji: "🔥",
        image:"images/chicken pizza.jpg"
    },
    {
        id: 2,
        name: "Biryani Supreme",
        description: "Aromatic basmati rice, tender chicken, and biryani masala with cheese blend",
        price: 1399,
        category: "desi-special",
        isPopular: true,
        emoji: "👑"
    },
    {
        id: 3,
        name: "Seekh Kebab Delight",
        description: "Juicy seekh kebab pieces with mint chutney, onions, and mozzarella cheese",
        price: 1199,
        category: "desi-special",
        isPopular: false,
        emoji: "🌶️"
    },
    {
        id: 4,
        name: "Lahori Charga Special",
        description: "Spicy charga chicken pieces with traditional Lahori spices and cheese",
        price: 1449,
        category: "desi-special",
        isPopular: true,
        emoji: "🍗"
    },
    {
        id: 5,
        name: "Desi Tikka Pizza",
        description: "Chicken tikka with yogurt-based sauce, onions, and green chilies",
        price: 1249,
        category: "desi-special",
        isPopular: false,
        emoji: "🥘"
    },
    {
        id: 6,
        name: "Pakistani BBQ",
        description: "Mixed BBQ with chicken, beef, and lamb pieces in traditional spices",
        price: 1599,
        category: "desi-special",
        isPopular: true,
        emoji: "🔥"
    },

    // Classic Pizzas
    {
        id: 7,
        name: "Margherita Classic",
        description: "Fresh tomatoes, mozzarella cheese, and basil leaves on thin crust",
        price: 899,
        category: "classic",
        isPopular: false,
        emoji: "🍅"
    },
    {
        id: 8,
        name: "Pepperoni Deluxe",
        description: "Premium pepperoni slices with extra mozzarella and oregano",
        price: 1099,
        category: "classic",
        isPopular: true,
        emoji: "🍕"
    },
    {
        id: 9,
        name: "Chicken Supreme",
        description: "Grilled chicken, mushrooms, bell peppers, and onions with cheese",
        price: 1199,
        category: "classic",
        isPopular: true,
        emoji: "🐔"
    },
    {
        id: 10,
        name: "Four Cheese",
        description: "Mozzarella, cheddar, parmesan, and feta cheese blend",
        price: 1149,
        category: "classic",
        isPopular: false,
        emoji: "🧀"
    },
    {
        id: 11,
        name: "Veggie Garden",
        description: "Fresh vegetables with mushrooms, olives, and bell peppers",
        price: 999,
        category: "classic",
        isPopular: false,
        emoji: "🥬"
    },

    // Special Deals
    {
        id: 12,
        name: "Family Feast Deal",
        description: "2 Large pizzas + 1.5L drink + garlic bread + 4 brownies",
        price: 2999,
        category: "deals",
        isPopular: true,
        emoji: "👨‍👩‍👧‍👦"
    },
    {
        id: 13,
        name: "Student Special",
        description: "Medium pizza + drink + fries - Perfect for university students!",
        price: 1499,
        category: "deals",
        isPopular: true,
        emoji: "🎓"
    },
    {
        id: 14,
        name: "Midnight Combo",
        description: "Large pizza + 2 drinks + chicken wings - Available after 10 PM",
        price: 2199,
        category: "deals",
        isPopular: true,
        emoji: "🌙"
    },
    {
        id: 15,
        name: "Weekend Special",
        description: "Buy 2 get 1 free on all desi special pizzas (Sat-Sun only)",
        price: 2599,
        category: "deals",
        isPopular: true,
        emoji: "🎉"
    },

    // Beverages
    {
        id: 16,
        name: "Fresh Lassi",
        description: "Traditional sweet yogurt drink - Perfect with spicy pizza",
        price: 199,
        category: "beverages",
        isPopular: true,
        emoji: "🥛"
    },
    {
        id: 17,
        name: "Rooh Afza Shake",
        description: "Classic Pakistani summer drink with ice cream",
        price: 249,
        category: "beverages",
        isPopular: true,
        emoji: "🌹"
    },
    {
        id: 18,
        name: "Mint Margarita",
        description: "Fresh mint leaves with lemon and sprite - refreshing mocktail",
        price: 299,
        category: "beverages",
        isPopular: false,
        emoji: "🌿"
    },
    {
        id: 19,
        name: "Kashmiri Chai",
        description: "Traditional pink tea with nuts - hot beverage",
        price: 179,
        category: "beverages",
        isPopular: false,
        emoji: "🍵"
    },
    {
        id: 20,
        name: "Cold Coffee",
        description: "Iced coffee with whipped cream and chocolate syrup",
        price: 329,
        category: "beverages",
        isPopular: true,
        emoji: "☕"
    },
    {
        id: 21,
        name: "Soft Drinks",
        description: "Coca Cola, Sprite, Fanta - 500ml bottles",
        price: 149,
        category: "beverages",
        isPopular: false,
        emoji: "🥤"
    }
];

// Popular items for quick access
const popularItems = menuData.filter(item => item.isPopular);

// Categories for easy filtering
const categories = [
    { id: 'all', name: 'All Items', count: menuData.length },
    { id: 'desi-special', name: 'Desi Special', count: menuData.filter(item => item.category === 'desi-special').length },
    { id: 'classic', name: 'Classic Pizzas', count: menuData.filter(item => item.category === 'classic').length },
    { id: 'deals', name: 'Special Deals', count: menuData.filter(item => item.category === 'deals').length },
    { id: 'beverages', name: 'Beverages', count: menuData.filter(item => item.category === 'beverages').length }
];

// Function to get items by category
function getItemsByCategory(category) {
    if (category === 'all') {
        return menuData;
    }
    return menuData.filter(item => item.category === category);
}

// Function to get item by ID
function getItemById(id) {
    return menuData.find(item => item.id === parseInt(id));
}

// Function to search items
function searchItems(query) {
    const searchTerm = query.toLowerCase();
    return menuData.filter(item => 
        item.name.toLowerCase().includes(searchTerm) || 
        item.description.toLowerCase().includes(searchTerm)
    );
}

// Export for use in other files (if using modules)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        menuData,
        popularItems,
        categories,
        getItemsByCategory,
        getItemById,
        searchItems
    };
}