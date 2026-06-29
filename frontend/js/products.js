// FashionHub Product Database
var products = [
  // Men's Products (10)
  {
    id: 1,
    name: "Classic Black T-Shirt",
    category: "Men",
    subcategory: "T-Shirts",
    brand: "StyleWear",
    price: 499,
    originalPrice: 799,
    rating: 4.5,
    reviews: 245,
    description: "Premium quality black t-shirt perfect for everyday wear. Made from 100% cotton fabric, breathable and comfortable.",
    image: "images/men/classic-black-tshirt.jpg",
    images: [
      "images/men/classic-black-tshirt-side.jpg",
      "images/men/classic-black-tshirt-back.jpg",
      "images/men/classic-black-tshirt-detail.jpg",
      "images/men/classic-black-tshirt-model.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 45,
    colors: ["Black", "White", "Navy"]
  },
  {
    id: 2,
    name: "Blue Denim Jeans",
    category: "Men",
    subcategory: "Jeans",
    brand: "DenimCo",
    price: 1299,
    originalPrice: 1999,
    rating: 4.7,
    reviews: 512,
    description: "Stylish blue denim jeans with comfortable fit. Perfect for casual and semi-formal occasions.",
    image: "images/men/blue-denim-jeans.jpg",
    images: [
      "images/men/blue-denim-jeans-side.jpg",
      "images/men/blue-denim-jeans-back.jpg",
      "images/men/blue-denim-jeans-detail.jpg",
      "images/men/blue-denim-jeans-model.jpg"
    ],
    sizes: ["28", "30", "32", "34", "36"],
    stock: 30,
    colors: ["Light Blue", "Dark Blue", "Black"]
  },
  {
    id: 3,
    name: "Formal White Shirt",
    category: "Men",
    subcategory: "Shirts",
    brand: "FormalStyle",
    price: 799,
    originalPrice: 1299,
    rating: 4.4,
    reviews: 189,
    description: "Crisp white formal shirt ideal for office and formal occasions. Premium cotton blend.",
    image: "images/men/formal-white-shirt.jpg",
    images: [
      "images/men/formal-white-shirt-side.jpg",
      "images/men/formal-white-shirt-back.jpg",
      "images/men/formal-white-shirt-detail.jpg",
      "images/men/formal-white-shirt-model.jpg"
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 25,
    colors: ["White", "Light Blue", "Pink"]
  },
  {
    id: 4,
    name: "Leather Jacket Brown",
    category: "Men",
    subcategory: "Jackets",
    brand: "LeatherPro",
    price: 3499,
    originalPrice: 5999,
    rating: 4.8,
    reviews: 423,
    description: "Premium brown leather jacket for a classic, sophisticated look. Perfect for all seasons.",
    image: "images/men/leather-jacket-brown.jpg",
    images: [
      "images/men/leather-jacket-brown-side.jpg",
      "images/men/leather-jacket-brown-back.jpg",
      "images/men/leather-jacket-brown-detail.jpg",
      "images/men/leather-jacket-brown-model.jpg"
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 15,
    colors: ["Brown", "Black"]
  },
  {
    id: 5,
    name: "Running Shoes Black",
    category: "Men",
    subcategory: "Shoes",
    brand: "SportRun",
    price: 2499,
    originalPrice: 3999,
    rating: 4.6,
    reviews: 678,
    description: "Comfortable running shoes with excellent grip and cushioning. Suitable for gym and outdoor activities.",
    image: "images/men/running-shoes-black.jpg",
    images: [
      "images/men/running-shoes-black-side.jpg",
      "images/men/running-shoes-black-back.jpg",
      "images/men/running-shoes-black-detail.jpg",
      "images/men/running-shoes-black-model.jpg"
    ],
    sizes: ["6", "7", "8", "9", "10", "11"],
    stock: 50,
    colors: ["Black", "White", "Blue"]
  },
  {
    id: 6,
    name: "Casual Grey Hoodie",
    category: "Men",
    subcategory: "T-Shirts",
    brand: "ComfortWear",
    price: 899,
    originalPrice: 1499,
    rating: 4.5,
    reviews: 334,
    description: "Cozy grey hoodie perfect for casual outings and lazy days. Made from soft cotton-polyester blend.",
    image: "images/men/casual-grey-hoodie.jpg",
    images: [
      "images/men/casual-grey-hoodie-side.jpg",
      "images/men/casual-grey-hoodie-back.jpg",
      "images/men/casual-grey-hoodie-detail.jpg",
      "images/men/casual-grey-hoodie-model.jpg"
    ],
    sizes: ["S", "M", "L", "XL", "XXL"],
    stock: 35,
    colors: ["Grey", "Black", "Navy"]
  },
  {
    id: 7,
    name: "Chino Khaki Pants",
    category: "Men",
    subcategory: "Jeans",
    brand: "CasualStyle",
    price: 1099,
    originalPrice: 1799,
    rating: 4.4,
    reviews: 267,
    description: "Versatile khaki chino pants suitable for casual and semi-formal wear. Comfortable fit.",
    image: "images/men/chino-khaki-pants.jpg",
    images: [
      "images/men/chino-khaki-pants-side.jpg",
      "images/men/chino-khaki-pants-back.jpg",
      "images/men/chino-khaki-pants-detail.jpg",
      "images/men/chino-khaki-pants-model.jpg"
    ],
    sizes: ["28", "30", "32", "34", "36"],
    stock: 28,
    colors: ["Khaki", "Navy", "Olive"]
  },
  {
    id: 8,
    name: "Polo Shirt Navy",
    category: "Men",
    subcategory: "Shirts",
    brand: "ClassicWear",
    price: 649,
    originalPrice: 1099,
    rating: 4.3,
    reviews: 201,
    description: "Classic navy polo shirt for a smart casual look. Made from premium pique cotton.",
    image: "images/men/polo-shirt-navy.jpg",
    images: [
      "images/men/polo-shirt-navy-side.jpg",
      "images/men/polo-shirt-navy-back.jpg",
      "images/men/polo-shirt-navy-detail.jpg",
      "images/men/polo-shirt-navy-model.jpg"
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 40,
    colors: ["Navy", "White", "Red"]
  },
  {
    id: 9,
    name: "Denim Jacket Blue",
    category: "Men",
    subcategory: "Jackets",
    brand: "DenimWear",
    price: 1699,
    originalPrice: 2699,
    rating: 4.6,
    reviews: 389,
    description: "Trendy blue denim jacket perfect for layering. Classic style that never goes out of fashion.",
    image: "images/men/denim-jacket-blue.jpg",
    images: [
      "images/men/denim-jacket-blue-side.jpg",
      "images/men/denim-jacket-blue-back.jpg",
      "images/men/denim-jacket-blue-detail.jpg",
      "images/men/denim-jacket-blue-model.jpg"
    ],
    sizes: ["S", "M", "L", "XL"],
    stock: 22,
    colors: ["Light Blue", "Dark Blue", "Black"]
  },
  {
    id: 10,
    name: "Casual Sneakers White",
    category: "Men",
    subcategory: "Shoes",
    brand: "StreetStyle",
    price: 1799,
    originalPrice: 2999,
    rating: 4.5,
    reviews: 456,
    description: "Stylish white casual sneakers perfect for everyday wear. Comfortable and versatile.",
    image: "images/men/casual-sneakers-white.jpg",
    images: [
      "images/men/casual-sneakers-white-side.jpg",
      "images/men/casual-sneakers-white-back.jpg",
      "images/men/casual-sneakers-white-detail.jpg",
      "images/men/casual-sneakers-white-model.jpg"
    ],
    sizes: ["6", "7", "8", "9", "10", "11"],
    stock: 55,
    colors: ["White", "Black", "Grey"]
  },

  // Women's Products (10)
  {
    id: 11,
    name: "Pink Casual Dress",
    category: "Women",
    subcategory: "Dresses",
    brand: "ElegantWear",
    price: 999,
    originalPrice: 1699,
    rating: 4.6,
    reviews: 345,
    description: "Beautiful pink casual dress perfect for parties and casual outings. Comfortable and stylish.",
    image: "images/women/pink-casual-dress.jpg",
    images: [
      "images/women/pink-casual-dress-side.jpg",
      "images/women/pink-casual-dress-back.jpg",
      "images/women/pink-casual-dress-detail.jpg",
      "images/women/pink-casual-dress-model.jpg"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 38,
    colors: ["Pink", "Blue", "White"]
  },
  {
    id: 12,
    name: "Black Skinny Jeans",
    category: "Women",
    subcategory: "Jeans",
    brand: "DenimCo",
    price: 1199,
    originalPrice: 1899,
    rating: 4.7,
    reviews: 567,
    description: "Trendy black skinny jeans that flatter every figure. Perfect for casual and formal occasions.",
    image: "images/women/black-skinny-jeans.jpg",
    images: [
      "images/women/black-skinny-jeans-side.jpg",
      "images/women/black-skinny-jeans-back.jpg",
      "images/women/black-skinny-jeans-detail.jpg",
      "images/women/black-skinny-jeans-model.jpg"
    ],
    sizes: ["24", "26", "28", "30"],
    stock: 32,
    colors: ["Black", "Blue", "Grey"]
  },
  {
    id: 13,
    name: "White Crop Top",
    category: "Women",
    subcategory: "T-Shirts",
    brand: "StyleWear",
    price: 549,
    originalPrice: 899,
    rating: 4.4,
    reviews: 278,
    description: "Trendy white crop top perfect for summer. Great to pair with jeans or skirts.",
    image: "images/women/white-crop-top.jpg",
    images: [
      "images/women/white-crop-top-side.jpg",
      "images/women/white-crop-top-back.jpg",
      "images/women/white-crop-top-detail.jpg",
      "images/women/white-crop-top-model.jpg"
    ],
    sizes: ["XS", "S", "M", "L"],
    stock: 42,
    colors: ["White", "Black", "Red"]
  },
  {
    id: 14,
    name: "Denim Jacket Light Blue",
    category: "Women",
    subcategory: "Jackets",
    brand: "DenimWear",
    price: 1599,
    originalPrice: 2599,
    rating: 4.5,
    reviews: 401,
    description: "Lightweight denim jacket perfect for layering. Classic style for all seasons.",
    image: "images/women/denim-jacket-light-blue.jpg",
    images: [
      "images/women/denim-jacket-light-blue-side.jpg",
      "images/women/denim-jacket-light-blue-back.jpg",
      "images/women/denim-jacket-light-blue-detail.jpg",
      "images/women/denim-jacket-light-blue-model.jpg"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 26,
    colors: ["Light Blue", "Dark Blue"]
  },
  {
    id: 15,
    name: "Women's Running Shoes",
    category: "Women",
    subcategory: "Shoes",
    brand: "SportRun",
    price: 2299,
    originalPrice: 3699,
    rating: 4.6,
    reviews: 512,
    description: "Professional running shoes designed for women with excellent cushioning and support.",
    image: "images/women/womens-running-shoes.jpg",
    images: [
      "images/women/womens-running-shoes-side.jpg",
      "images/women/womens-running-shoes-back.jpg",
      "images/women/womens-running-shoes-detail.jpg",
      "images/women/womens-running-shoes-model.jpg"
    ],
    sizes: ["4", "5", "6", "7", "8", "9"],
    stock: 48,
    colors: ["Pink", "Purple", "Grey"]
  },
  {
    id: 16,
    name: "Floral Summer Dress",
    category: "Women",
    subcategory: "Dresses",
    brand: "SummerStyle",
    price: 1299,
    originalPrice: 2199,
    rating: 4.7,
    reviews: 423,
    description: "Beautiful floral summer dress perfect for beach vacations and casual outings.",
    image: "images/women/floral-summer-dress.jpg",
    images: [
      "images/women/floral-summer-dress-side.jpg",
      "images/women/floral-summer-dress-back.jpg",
      "images/women/floral-summer-dress-detail.jpg",
      "images/women/floral-summer-dress-model.jpg"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 29,
    colors: ["Floral", "Blue", "Yellow"]
  },
  {
    id: 17,
    name: "Black Yoga Pants",
    category: "Women",
    subcategory: "Jeans",
    brand: "ActiveWear",
    price: 899,
    originalPrice: 1499,
    rating: 4.5,
    reviews: 356,
    description: "Comfortable black yoga pants perfect for gym and casual wear. High waist design.",
    image: "images/women/black-yoga-pants.jpg",
    images: [
      "images/women/black-yoga-pants-side.jpg",
      "images/women/black-yoga-pants-back.jpg",
      "images/women/black-yoga-pants-detail.jpg",
      "images/women/black-yoga-pants-model.jpg"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 51,
    colors: ["Black", "Grey", "Navy"]
  },
  {
    id: 18,
    name: "Striped Casual Shirt",
    category: "Women",
    subcategory: "T-Shirts",
    brand: "CasualWear",
    price: 699,
    originalPrice: 1199,
    rating: 4.4,
    reviews: 289,
    description: "Stylish striped casual shirt perfect for everyday wear. Breathable cotton fabric.",
    image: "images/women/striped-casual-shirt.jpg",
    images: [
      "images/women/striped-casual-shirt-side.jpg",
      "images/women/striped-casual-shirt-back.jpg",
      "images/women/striped-casual-shirt-detail.jpg",
      "images/women/striped-casual-shirt-model.jpg"
    ],
    sizes: ["XS", "S", "M", "L", "XL"],
    stock: 35,
    colors: ["Blue Stripe", "Pink Stripe", "Black Stripe"]
  },
  {
    id: 19,
    name: "Leather Crossbody Bag",
    category: "Women",
    subcategory: "Accessories",
    brand: "FashionLux",
    price: 1999,
    originalPrice: 3499,
    rating: 4.7,
    reviews: 334,
    description: "Premium leather crossbody bag perfect for casual and formal occasions.",
    image: "images/women/leather-crossbody-bag.jpg",
    images: [
      "images/women/leather-crossbody-bag-side.jpg",
      "images/women/leather-crossbody-bag-back.jpg",
      "images/women/leather-crossbody-bag-detail.jpg",
      "images/women/leather-crossbody-bag-model.jpg"
    ],
    sizes: ["One Size"],
    stock: 18,
    colors: ["Black", "Brown", "Tan"]
  },
  {
    id: 20,
    name: "Casual Sneakers Pink",
    category: "Women",
    subcategory: "Shoes",
    brand: "StreetStyle",
    price: 1699,
    originalPrice: 2899,
    rating: 4.6,
    reviews: 389,
    description: "Stylish pink casual sneakers perfect for everyday wear. Comfortable and trendy.",
    image: "images/women/casual-sneakers-pink.jpg",
    images: [
      "images/women/casual-sneakers-pink-side.jpg",
      "images/women/casual-sneakers-pink-back.jpg",
      "images/women/casual-sneakers-pink-detail.jpg",
      "images/women/casual-sneakers-pink-model.jpg"
    ],
    sizes: ["4", "5", "6", "7", "8", "9"],
    stock: 44,
    colors: ["Pink", "White", "Black"]
  },

  // Kids Products (10)
  {
    id: 21,
    name: "Kids Blue T-Shirt",
    category: "Kids",
    subcategory: "T-Shirts",
    brand: "KidsWear",
    price: 349,
    originalPrice: 599,
    rating: 4.5,
    reviews: 267,
    description: "Comfortable blue t-shirt for kids. Perfect for daily wear and playtime.",
    image: "images/kids/kids-blue-tshirt.jpg",
    images: [
      "images/kids/kids-blue-tshirt-side.jpg",
      "images/kids/kids-blue-tshirt-back.jpg",
      "images/kids/kids-blue-tshirt-detail.jpg",
      "images/kids/kids-blue-tshirt-model.jpg"
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    stock: 60,
    colors: ["Blue", "Red", "Green"]
  },
  {
    id: 22,
    name: "Kids Denim Shorts",
    category: "Kids",
    subcategory: "Shorts",
    brand: "PlayWear",
    price: 449,
    originalPrice: 799,
    rating: 4.4,
    reviews: 178,
    description: "Durable denim shorts for kids. Great for outdoor activities and casual wear.",
    image: "images/kids/kids-denim-shorts.jpg",
    images: [
      "images/kids/kids-denim-shorts-side.jpg",
      "images/kids/kids-denim-shorts-back.jpg",
      "images/kids/kids-denim-shorts-detail.jpg",
      "images/kids/kids-denim-shorts-model.jpg"
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    stock: 42,
    colors: ["Blue", "Black"]
  },
  {
    id: 23,
    name: "Kids Grey Hoodie",
    category: "Kids",
    subcategory: "T-Shirts",
    brand: "ComfortKids",
    price: 699,
    originalPrice: 1199,
    rating: 4.6,
    reviews: 234,
    description: "Cozy grey hoodie perfect for winter and casual wear. Soft and warm.",
    image: "images/kids/kids-grey-hoodie.jpg",
    images: [
      "images/kids/kids-grey-hoodie-side.jpg",
      "images/kids/kids-grey-hoodie-back.jpg",
      "images/kids/kids-grey-hoodie-detail.jpg",
      "images/kids/kids-grey-hoodie-model.jpg"
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    stock: 38,
    colors: ["Grey", "Black", "Navy"]
  },
  {
    id: 24,
    name: "Kids Colorful Dress",
    category: "Kids",
    subcategory: "Dresses",
    brand: "LittleStyle",
    price: 599,
    originalPrice: 999,
    rating: 4.5,
    reviews: 189,
    description: "Colorful and fun dress for kids. Perfect for parties and special occasions.",
    image: "images/kids/kids-colorful-dress.jpg",
    images: [
      "images/kids/kids-colorful-dress-side.jpg",
      "images/kids/kids-colorful-dress-back.jpg",
      "images/kids/kids-colorful-dress-detail.jpg",
      "images/kids/kids-colorful-dress-model.jpg"
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y"],
    stock: 35,
    colors: ["Rainbow", "Pink", "Purple"]
  },
  {
    id: 25,
    name: "Kids Sport Shoes",
    category: "Kids",
    subcategory: "Shoes",
    brand: "SportKids",
    price: 1299,
    originalPrice: 1999,
    rating: 4.6,
    reviews: 345,
    description: "Comfortable sport shoes for active kids. Great for running and outdoor play.",
    image: "images/kids/kids-sport-shoes.jpg",
    images: [
      "images/kids/kids-sport-shoes-side.jpg",
      "images/kids/kids-sport-shoes-back.jpg",
      "images/kids/kids-sport-shoes-detail.jpg",
      "images/kids/kids-sport-shoes-model.jpg"
    ],
    sizes: ["1", "2", "3", "4", "5", "6"],
    stock: 52,
    colors: ["Black", "Blue", "Red"]
  },
  {
    id: 26,
    name: "Kids Graphic T-Shirt",
    category: "Kids",
    subcategory: "T-Shirts",
    brand: "FunWear",
    price: 399,
    originalPrice: 699,
    rating: 4.4,
    reviews: 212,
    description: "Fun graphic t-shirt with cool designs. Perfect for kids who love style.",
    image: "images/kids/kids-graphic-tshirt.jpg",
    images: [
      "images/kids/kids-graphic-tshirt-side.jpg",
      "images/kids/kids-graphic-tshirt-back.jpg",
      "images/kids/kids-graphic-tshirt-detail.jpg",
      "images/kids/kids-graphic-tshirt-model.jpg"
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    stock: 48,
    colors: ["Navy", "White", "Grey"]
  },
  {
    id: 27,
    name: "Kids Denim Jacket",
    category: "Kids",
    subcategory: "Jackets",
    brand: "DenimKids",
    price: 899,
    originalPrice: 1499,
    rating: 4.5,
    reviews: 156,
    description: "Stylish denim jacket for kids. Perfect for layering and casual outings.",
    image: "images/kids/kids-denim-jacket.jpg",
    images: [
      "images/kids/kids-denim-jacket-side.jpg",
      "images/kids/kids-denim-jacket-back.jpg",
      "images/kids/kids-denim-jacket-detail.jpg",
      "images/kids/kids-denim-jacket-model.jpg"
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    stock: 28,
    colors: ["Light Blue", "Dark Blue"]
  },
  {
    id: 28,
    name: "Kids Cargo Pants",
    category: "Kids",
    subcategory: "Shorts",
    brand: "AdventureWear",
    price: 699,
    originalPrice: 1199,
    rating: 4.5,
    reviews: 198,
    description: "Durable cargo pants for active kids. Perfect for outdoor adventures.",
    image: "images/kids/kids-cargo-pants.jpg",
    images: [
      "images/kids/kids-cargo-pants-side.jpg",
      "images/kids/kids-cargo-pants-back.jpg",
      "images/kids/kids-cargo-pants-detail.jpg",
      "images/kids/kids-cargo-pants-model.jpg"
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    stock: 34,
    colors: ["Khaki", "Black", "Olive"]
  },
  {
    id: 29,
    name: "Kids Winter Jacket",
    category: "Kids",
    subcategory: "Jackets",
    brand: "WinterKids",
    price: 1499,
    originalPrice: 2499,
    rating: 4.7,
    reviews: 267,
    description: "Warm and cozy winter jacket for kids. Perfect for cold weather.",
    image: "images/kids/kids-winter-jacket.jpg",
    images: [
      "images/kids/kids-winter-jacket-side.jpg",
      "images/kids/kids-winter-jacket-back.jpg",
      "images/kids/kids-winter-jacket-detail.jpg",
      "images/kids/kids-winter-jacket-model.jpg"
    ],
    sizes: ["2-3Y", "4-5Y", "6-7Y", "8-9Y", "10-11Y"],
    stock: 25,
    colors: ["Black", "Red", "Blue"]
  },
  {
    id: 30,
    name: "Kids Casual Sneakers",
    category: "Kids",
    subcategory: "Shoes",
    brand: "KidsStyle",
    price: 999,
    originalPrice: 1599,
    rating: 4.6,
    reviews: 289,
    description: "Comfortable casual sneakers for kids. Great for daily wear and play.",
    image: "images/kids/kids-casual-sneakers.jpg",
    images: [
      "images/kids/kids-casual-sneakers-side.jpg",
      "images/kids/kids-casual-sneakers-back.jpg",
      "images/kids/kids-casual-sneakers-detail.jpg",
      "images/kids/kids-casual-sneakers-model.jpg"
    ],
    sizes: ["1", "2", "3", "4", "5", "6"],
    stock: 50,
    colors: ["White", "Black", "Blue"]
  }
];

// Function to get product by ID
function getProductById(id) {
  const numId = parseInt(id, 10);
  return products.find(product => product.id === numId);
}

// Function to get products by category
function getProductsByCategory(category) {
  return products.filter(product => product.category === category);
}

// Function to get products by subcategory
function getProductsBySubcategory(subcategory) {
  return products.filter(product => product.subcategory === subcategory);
}

// Function to search products
function searchProducts(query) {
  const searchTerm = query.toLowerCase();
  return products.filter(product =>
    product.name.toLowerCase().includes(searchTerm) ||
    product.category.toLowerCase().includes(searchTerm) ||
    product.brand.toLowerCase().includes(searchTerm) ||
    product.subcategory.toLowerCase().includes(searchTerm)
  );
}

// Function to filter products by multiple criteria
function filterProducts(filters) {
  return products.filter(product => {
    // Category filter
    if (filters.categories && filters.categories.length > 0) {
      if (!filters.categories.includes(product.category)) return false;
    }

    // Subcategory filter
    if (filters.subcategories && filters.subcategories.length > 0) {
      if (!filters.subcategories.includes(product.subcategory)) return false;
    }

    // Price filter
    if (filters.minPrice && product.price < filters.minPrice) return false;
    if (filters.maxPrice && product.price > filters.maxPrice) return false;

    // Rating filter
    if (filters.minRating && product.rating < filters.minRating) return false;

    return true;
  });
}

// Function to sort products
function sortProducts(productsArray, sortBy) {
  const sorted = [...productsArray];

  switch (sortBy) {
    case 'price-low-high':
      return sorted.sort((a, b) => a.price - b.price);
    case 'price-high-low':
      return sorted.sort((a, b) => b.price - a.price);
    case 'newest':
      return sorted.reverse();
    case 'best-rated':
      return sorted.sort((a, b) => b.rating - a.rating);
    default:
      return sorted;
  }
}
