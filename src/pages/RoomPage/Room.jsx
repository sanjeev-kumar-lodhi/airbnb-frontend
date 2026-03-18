const room = {
  id: 1,
  lat:28.6139,
lng:77.2090,


  title: "Green Terrace Retreat - Private 1BHK",



  propertyType: "Entire apartment",

  city: "Delhi",

  country: "India",

  pricePerNight: 1983,
  defaultCheckIn: "2026-03-22",
  defaultCheckOut: "2026-04-14",



 roomInfo:"1 bedroom 3 guest kitchen ",

  description:
    "Relax in this peaceful and stylish private 1BHK apartment with terrace views. Perfect for couples or small families looking for a comfortable stay in Delhi.",

 host:{
  name:"Aamir",
  avatar:"https://randomuser.me/api/portraits/men/32.jpg",
  isSuperhost:true,
  hostingDuration:"11 months hosting"
  , yearsHosting:"4 years",
  responseRate:"100%",
  responseTime:"within an hour"
},
rating:4.95,

reviews:127,

ratingBreakdown:[
  {category:"Cleanliness",score:4.8},
  {category:"Accuracy",score:5.0},
  {category:"Check-in",score:4.9},
  {category:"Communication",score:5.0},
  {category:"Location",score:4.9},
  {category:"Value",score:4.8}
]
,

 amenities:[
  {name:"Kitchen",icon:"🍳"},
  {name:"Wifi",icon:"📶"},
  {name:"Dedicated workspace",icon:"🧑‍💻"},
  {name:"Free on-street parking",icon:"🚗"},
  {name:"Pets allowed",icon:"🐾"},
  {name:"TV",icon:"📺"},
  {name:"Lift",icon:"🛗"},
  {name:"Air conditioning",icon:"❄"},
  {name:"Hair dryer",icon:"💨"},
  {name:"Carbon monoxide alarm",icon:"🚨"}
],

  images: [
    "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200",
    "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=1200",
    "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=1200",
    "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200",
    "https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=1200",
    "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1200",
    "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
    "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?w=1200",
  ],


  bookingOptions: [
    {
      type: "Non-refundable",
      price: 5951,
      description:
        "Free cancellation for 24 hours. After that, the reservation is non-refundable.",
    },
    {
      type: "Refundable",
      price: 6590,
      description:
        "Free cancellation for 24 hours. Cancel before 7 April for a partial refund.",
    },
  ],
  policies:{
  houseRules:[
    "Check-in after 2:00 pm",
    "Checkout before 11:00 am"
  ],

  safety:[
    "Carbon monoxide alarm",
    "Smoke alarm"
  ],

  cancellation:[
    "Free cancellation before 7 Apr",
    "Partial refund after that"
  ]
}
};

export default room;