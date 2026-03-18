export const rowsData = [
  {
    title: "Recently viewed",
    size: "large",
    properties: [
      { id: 1, location: "Bhopal", rating: 4.98, price: "₹32,045", image: "/images/1.jpg" },
      { id: 2, location: "Indore", rating: 4.75, price: "₹24,034", image: "/images/2.jpg" },
      { id: 3, location: "Candolim", rating: 4.8, price: "₹41,083", image: "/images/3.jpg" },
      { id: 4, location: "Calangute", rating: 4.84, price: "₹25,983", image: "/images/4.jpg" },
      { id: 5, location: "Arpora", rating: 4.91, price: "₹39,029", image: "/images/5.jpg" },
      { id: 6, location: "Delhi", rating: 4.7, price: "₹22,000", image: "/images/6.jpg" },
      { id: 7, location: "Mumbai", rating: 4.85, price: "₹45,000", image: "/images/7.jpg" },
      { id: 8, location: "Pune", rating: 4.82, price: "₹28,000", image: "/images/8.jpg" },
      { id: 9, location: "Jaipur", rating: 4.76, price: "₹19,000", image: "/images/9.jpg" },
      { id: 10, location: "Goa", rating: 4.9, price: "₹48,000", image: "/images/10.jpg" },
      { id: 11, location: "Udaipur", rating: 4.83, price: "₹31,000", image: "/images/11.jpg" },
      { id: 12, location: "Agra", rating: 4.65, price: "₹17,000", image: "/images/12.jpg" },
      { id: 13, location: "Shimla", rating: 4.92, price: "₹33,000", image: "/images/13.jpg" },
      { id: 14, location: "Manali", rating: 4.88, price: "₹35,000", image: "/images/14.jpg" },
      { id: 15, location: "Kerala", rating: 4.86, price: "₹40,000", image: "/images/15.jpg" }
    ]
  },

  {
    title: "Available for similar dates",
    size: "small",
    properties: Array.from({ length: 15 }, (_, i) => ({
      id: i,
      location: "Bhopal",
      rating: (4.8 + Math.random() * 0.4).toFixed(2),
      price: "₹25,983",
      image: `/images/${(i % 10) + 1}.jpg`
    }))
  },

  {
    title: "Popular homes in Paris",
    size: "small",
    properties: Array.from({ length: 15 }, (_, i) => ({
      id: i,
      location: "Paris",
      rating: (4.6 + Math.random() * 0.4).toFixed(2),
      price: "₹1,38,911",
      image: `/images/${(i % 10) + 1}.jpg`
    }))
  },

  {
    title: "Stay in London",
    size: "small",
    properties: Array.from({ length: 15 }, (_, i) => ({
      id: i,
      location: "London",
      rating: (4.6 + Math.random() * 0.4).toFixed(2),
      price: "₹1,70,000",
      image: `/images/${(i % 10) + 1}.jpg`
    }))
  },

  {
    title: "Homes in Dubai",
    size: "small",
    properties: Array.from({ length: 15 }, (_, i) => ({
      id: i,
      location: "Dubai",
      rating: (4.6 + Math.random() * 0.4).toFixed(2),
      price: "₹2,00,000",
      image: `/images/${(i % 10) + 1}.jpg`
    }))
  },

  {
    title: "Homes in Canada",
    size: "small",
    properties: Array.from({ length: 15 }, (_, i) => ({
      id: i,
      location: "Canada",
      rating: (4.6 + Math.random() * 0.4).toFixed(2),
      price: "₹1,80,000",
      image: `/images/${(i % 10) + 1}.jpg`
    }))
  }
];