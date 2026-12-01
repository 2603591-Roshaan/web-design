/**
 * Trekit — Less Suffer, More Safar.
 * Core Logic & Trips Dataset
 * Colors strictly adhere to the uploaded 5-color palette:
 * 1. Deep Pine: #0b322a
 * 2. Forest Teal: #265d50
 * 3. Sky Mist: #baccd6
 * 4. Warm Camel: #c89868
 * 5. Sand Cream: #dcd5cb
 */

// ========================================================
// 1. DATASET: 13 DESTINATIONS (STRICT PALETTE & SIMPLE ENGLISH)
// ========================================================
const DESTINATIONS = [
  {
    id: "hunza",
    title: "Hunza Valley",
    altitude: "2,400 m",
    altitudeNumber: 2400,
    altitudeSub: "Approx. altitude",
    region: "Gilgit-Baltistan",
    durationDays: 6,
    durationText: "6 days",
    category: "Valleys",
    pricePKR: 38500,
    headerColor: "#0b322a", // Deep Pine from palette
    difficulty: "Easy to Moderate",
    overview: "Hunza is famous for its peaceful villages, sweet apricots, and snowy peaks. Central Hunza (Karimabad) sits at around 2,400 meters with clean mountain air, historic forts, and friendly locals.",
    itinerary: [
      { day: "Day 1", title: "Drive to Naran / Chilas", desc: "Leave Islamabad in the morning. Stop by the river for hot tea and lunch. Stay the night near the river." },
      { day: "Day 2", title: "Arrival in Karimabad, Hunza", desc: "Enjoy mountain views along the Karakoram Highway. Stop to see Rakaposhi mountain up close. Check into hotel." },
      { day: "Day 3", title: "Baltit and Altit Forts", desc: "Walk through old stone streets. Tour the 700-year-old Baltit Fort and taste fresh local walnut cake." },
      { day: "Day 4", title: "Attabad Lake and Passu", desc: "Take a boat ride on bright blue Attabad Lake. Walk near the hanging bridge and see the sharp Passu peaks." },
      { day: "Day 5", title: "Khunjerab Pass (China Border)", desc: "Drive up the smooth road to the Pak-China border. Spot wild mountain marmots along the way." },
      { day: "Day 6", title: "Return to Islamabad", desc: "Have breakfast and head back home safely with tea breaks along the way." }
    ],
    highlights: [
      "Clean mountain air at 2,400 meters in Karimabad",
      "Boat ride on blue Attabad Lake",
      "Old Baltit and Altit stone forts",
      "Views of Rakaposhi and Passu peaks",
      "Fresh Hunza food and walnut cake"
    ],
    altitudeAdvisory: "At 2,400 meters, the air is clean and comfortable. Drink water regularly and wear light layers."
  },
  {
    id: "fairy-meadows",
    title: "Fairy Meadows",
    altitude: "3,300 m",
    altitudeNumber: 3300,
    altitudeSub: "Approx. altitude",
    region: "Gilgit-Baltistan",
    durationDays: 4,
    durationText: "4 days",
    category: "Mountains",
    pricePKR: 28500,
    headerColor: "#265d50", // Forest Teal from palette
    difficulty: "Mountain Hike",
    overview: "Fairy Meadows is a high grassy meadow at 3,300 meters right in front of Nanga Parbat (8,126 m). You sleep in cozy wooden huts with views of the giant snow mountain.",
    itinerary: [
      { day: "Day 1", title: "Islamabad to Raikhot Bridge", desc: "Drive along the highway to Raikhot. Rest at the riverside hotel for the night." },
      { day: "Day 2", title: "Jeep Ride and Walk to the Meadows", desc: "Take an exciting 4x4 mountain jeep ride, then walk 3 to 4 hours through pine trees to reach the huts." },
      { day: "Day 3", title: "Walk to Beyal Camp", desc: "A gentle walk through the forest closer to Nanga Parbat. Evening bonfire and stargazing." },
      { day: "Day 4", title: "Walk Down and Return", desc: "Hike down to the jeep point, ride back to our van, and head back to Islamabad." }
    ],
    highlights: [
      "Wake up to Nanga Parbat mountain right outside your door",
      "Highest elevation stay on this list at 3,300 meters",
      "Exciting mountain jeep ride with an experienced local driver",
      "Quiet pine forest walks and warm evening tea"
    ],
    altitudeAdvisory: "At 3,300 meters, walk slowly and drink warm soup or green tea. Our guides carry basic oxygen and medical kits."
  },
  {
    id: "skardu",
    title: "Skardu and Shangrila",
    altitude: "2,225 – 2,500 m",
    altitudeNumber: 2225,
    altitudeSub: "Approx. altitude",
    region: "Gilgit-Baltistan",
    durationDays: 7,
    durationText: "7 days",
    category: "Mountains",
    pricePKR: 42000,
    headerColor: "#265d50", // Forest Teal from palette
    difficulty: "Easy to Moderate",
    overview: "Skardu sits on a wide valley floor between 2,225 and 2,500 meters. It has calm lakes, sand dunes in the cold desert, and old stone palaces.",
    itinerary: [
      { day: "Day 1", title: "Islamabad to Chilas", desc: "Scenic road trip via the Hazara Motorway and river valleys. Rest for the night." },
      { day: "Day 2", title: "Drive to Skardu", desc: "Follow the Indus River gorge road into Skardu valley. Check into hotel." },
      { day: "Day 3", title: "Shangrila & Upper Kachura Lake", desc: "Visit the heart-shaped lake at Shangrila and take a relaxing wooden boat ride on Upper Kachura." },
      { day: "Day 4", title: "Katpana Cold Desert", desc: "Walk on soft sand dunes surrounded by snow mountains. Watch a quiet sunset." },
      { day: "Day 5", title: "Shigar Valley and Old Fort", desc: "Visit the 400-year-old restored Shigar Fort and walk around village fruit gardens." },
      { day: "Day 6", title: "Khaplu Palace", desc: "Tour the royal wooden palace at Khaplu and visit a historic stone mosque." },
      { day: "Day 7", title: "Return Trip", desc: "Fly or drive back to Islamabad with great photos and happy memories." }
    ],
    highlights: [
      "Shangrila heart-shaped lake and gardens",
      "Soft sand dunes in the Katpana cold desert",
      "Historic Shigar Fort and royal orchards",
      "Boat ride on Upper Kachura Lake"
    ],
    altitudeAdvisory: "Valley floor altitude is gentle (2,225 to 2,500 m). The climate is dry, so keep water and lip balm with you."
  },
  {
    id: "deosai",
    title: "Deosai Plains",
    altitude: "4,114 m",
    altitudeNumber: 4114,
    altitudeSub: "Approx. altitude",
    region: "Gilgit-Baltistan",
    durationDays: 5,
    durationText: "5 days",
    category: "Mountains",
    pricePKR: 34000,
    headerColor: "#265d50", // Forest Teal from palette
    difficulty: "High Altitude Safari",
    overview: "Deosai is one of the highest plateaus in the world at 4,114 meters. It is a vast green plain full of summer wildflowers, clear streams, and Himalayan brown bears.",
    itinerary: [
      { day: "Day 1", title: "Drive to Astore", desc: "Head out from Islamabad to the green hills of Astore valley." },
      { day: "Day 2", title: "Enter Deosai National Park", desc: "Ride 4x4 jeeps up onto the big plains. See green fields stretching to the horizon." },
      { day: "Day 3", title: "Sheosar Lake", desc: "Spend the day by the quiet blue lake. Spot wild marmots in the grass." },
      { day: "Day 4", title: "Clear Streams to Skardu", desc: "Cross the cold water streams of Bara Pani and drive down into Skardu." },
      { day: "Day 5", title: "Return Journey", desc: "Comfortable drive back towards Islamabad." }
    ],
    highlights: [
      "Huge open plains at 4,114 meters",
      "Peaceful Sheosar Lake",
      "Summer wildflowers and fresh mountain breezes",
      "Spotting wild bears and marmots from safe distance"
    ],
    altitudeAdvisory: "This is high altitude. We take things easy, drink plenty of warm fluids, and keep warm jackets handy."
  },
  {
    id: "swat",
    title: "Swat and Kalam",
    altitude: "2,000 m",
    altitudeNumber: 2000,
    altitudeSub: "Approx. altitude",
    region: "Khyber Pakhtunkhwa",
    durationDays: 4,
    durationText: "4 days",
    category: "Valleys",
    pricePKR: 22000,
    headerColor: "#0b322a", // Deep Pine from palette
    difficulty: "Easy / Family friendly",
    overview: "Swat is green and refreshing. Pine forests, fast-flowing rivers, and cool mountain air. Great trip for families with children or elders.",
    itinerary: [
      { day: "Day 1", title: "Drive to Malam Jabba", desc: "Smooth motorway drive to Swat. Ride the fun chairlift at Malam Jabba hill." },
      { day: "Day 2", title: "Drive to Kalam Valley", desc: "Follow the Swat River upstream past Bahrain to Kalam. Enjoy riverside trout dinner." },
      { day: "Day 3", title: "Ushu Pine Forest and Mahodand Lake", desc: "Take a jeep ride through tall pine trees to the green water of Mahodand Lake." },
      { day: "Day 4", title: "White Palace and Return", desc: "Visit the historical White Marble Palace and head back to Islamabad." }
    ],
    highlights: [
      "Chairlift ride at Malam Jabba",
      "Tall shady trees in Ushu Pine Forest",
      "Jeep ride to Mahodand Lake",
      "Fresh fried trout fish by the river"
    ],
    altitudeAdvisory: "Around 2,000 meters. Very easy on the body. Perfect for everyone."
  },
  {
    id: "naran",
    title: "Naran and Kaghan",
    altitude: "2,409 m",
    altitudeNumber: 2409,
    altitudeSub: "Approx. altitude",
    region: "Khyber Pakhtunkhwa",
    durationDays: 4,
    durationText: "4 days",
    category: "Valleys",
    pricePKR: 18500,
    headerColor: "#0b322a", // Deep Pine from palette
    difficulty: "Easy",
    overview: "Naran is a popular, lively mountain town along the cool Kunhar River. Easy roads, plenty of food stalls, and quick trips to nearby lakes.",
    itinerary: [
      { day: "Day 1", title: "Drive to Naran", desc: "Pass through Balakot and stop for tea beside Kiwai waterfall. Arrive in Naran." },
      { day: "Day 2", title: "Lake Saif-ul-Malook", desc: "Morning jeep ride to the famous lake. Walk around the shore and enjoy hot pakoras." },
      { day: "Day 3", title: "Babusar Top and Lulusar Lake", desc: "Drive up to Babusar Top for sweeping views, stopping at clear Lulusar Lake." },
      { day: "Day 4", title: "Rafting and Return", desc: "Try easy river rafting on the Kunhar river, then drive back to Islamabad." }
    ],
    highlights: [
      "Famous Lake Saif-ul-Malook with mountain views",
      "Cool breeze at Babusar Top",
      "Riverside chai and pakoras at Kiwai",
      "Fun river rafting on Kunhar River"
    ],
    altitudeAdvisory: "Naran town is 2,409 meters. Babusar Top can be cold, so bring a jacket."
  },
  {
    id: "neelum",
    title: "Neelum Valley",
    altitude: "1,980 m",
    altitudeNumber: 1980,
    altitudeSub: "Approx. altitude",
    region: "Azad Kashmir",
    durationDays: 4,
    durationText: "4 days",
    category: "Valleys",
    pricePKR: 23500,
    headerColor: "#0b322a", // Deep Pine from palette
    difficulty: "Easy to Moderate",
    overview: "Neelum Valley is lush, green, and peaceful. Wooden village houses, clean rivers, and mountain cable cars in Azad Kashmir.",
    itinerary: [
      { day: "Day 1", title: "Islamabad to Keran", desc: "Drive past Muzaffarabad along the Neelum River. Stay right by the water in Keran." },
      { day: "Day 2", title: "Sharda and Kel", desc: "Visit old Sharda ruins and continue up the valley to the village of Kel." },
      { day: "Day 3", title: "Arang Kel Village", desc: "Ride the local cable car across the river and walk up to the green plateau of Arang Kel." },
      { day: "Day 4", title: "Waterfalls and Return", desc: "See Dhani and Kutton waterfalls on the way back home." }
    ],
    highlights: [
      "Fairytale green village of Arang Kel",
      "River stays right on the water in Keran",
      "Cable car ride across the valley",
      "Traditional Kashmiri pink chai and kulcha"
    ],
    altitudeAdvisory: "Under 2,000 meters. Very comfortable and pleasant weather."
  },
  {
    id: "saif-ul-malook",
    title: "Saif-ul-Malook Lake",
    altitude: "3,224 m",
    altitudeNumber: 3224,
    altitudeSub: "Approx. altitude",
    region: "Khyber Pakhtunkhwa",
    durationDays: 3,
    durationText: "3 days",
    category: "Lakes",
    pricePKR: 19000,
    headerColor: "#265d50", // Forest Teal from palette
    difficulty: "Easy to Moderate",
    overview: "A famous high mountain lake at 3,224 meters with clear blue water reflecting Malika Parbat peak. Known for old folk tales of fairies and princes.",
    itinerary: [
      { day: "Day 1", title: "Islamabad to Naran", desc: "Drive up the river valley road to your hotel in Naran." },
      { day: "Day 2", title: "Day at the Lake", desc: "Ride a 4x4 jeep up to the lake. Walk by the water, ride horses, and have hot tea." },
      { day: "Day 3", title: "Return to Islamabad", desc: "Morning walk in Naran bazaar, then a relaxed drive back home." }
    ],
    highlights: [
      "Clear glacial lake at 3,224 meters",
      "Reflection of snowy Malika Parbat peak",
      "Lakeside horse riding and hot tea stalls",
      "Fun mountain jeep ride from Naran"
    ],
    altitudeAdvisory: "The lake is 3,224 meters. Wear a warm jacket because the wind can be chilly."
  },
  {
    id: "attabad",
    title: "Attabad Lake",
    altitude: "2,500 m",
    altitudeNumber: 2500,
    altitudeSub: "Approx. altitude",
    region: "Gilgit-Baltistan",
    durationDays: 3,
    durationText: "3 days",
    category: "Lakes",
    pricePKR: 29500,
    headerColor: "#265d50", // Forest Teal from palette
    difficulty: "Easy",
    overview: "A wide, bright turquoise lake created in 2010. High rock cliffs rise straight out of the water. Great for boating, jet skiing, and peaceful stays.",
    itinerary: [
      { day: "Day 1", title: "Arrival at Attabad", desc: "Pass through the smooth road tunnels and check into your lakeside room." },
      { day: "Day 2", title: "Boating and Lake Fun", desc: "Take a speedboat ride on the turquoise water. Relax with views of the cliffs." },
      { day: "Day 3", title: "Gulmit Village and Return", desc: "Visit a nearby village to see traditional carpet weaving, then head out." }
    ],
    highlights: [
      "Bright turquoise water between giant rock cliffs",
      "Speedboat rides and jet ski options",
      "Rooms right next to the lake",
      "Smooth paved highway access"
    ],
    altitudeAdvisory: "Around 2,500 meters. Very comfortable altitude with zero strenuous walking required."
  },
  {
    id: "murree",
    title: "Murree and Nathia Gali",
    altitude: "2,291 m",
    altitudeNumber: 2291,
    altitudeSub: "Approx. altitude",
    region: "Punjab and Khyber Pakhtunkhwa",
    durationDays: 3,
    durationText: "3 days",
    category: "Hill stations",
    pricePKR: 12500,
    headerColor: "#0b322a", // Deep Pine from palette
    difficulty: "Easy",
    overview: "A quick hill station trip only 2 hours from Islamabad. Tall pine trees, fresh air, walking trails, and cozy mountain markets.",
    itinerary: [
      { day: "Day 1", title: "Drive to Murree", desc: "Quick drive up the Murree Expressway. Evening stroll on Mall Road for hot corn and tea." },
      { day: "Day 2", title: "Pipeline Track in Nathia Gali", desc: "Walk the flat, scenic pine forest trail between Dunga Gali and Ayubia. Enjoy hot karahi." },
      { day: "Day 3", title: "Patriata Chairlift and Return", desc: "Take the cable car over the green trees, then drive back down to Islamabad." }
    ],
    highlights: [
      "Shady walking track through pine forest",
      "Cable car and chairlift at Patriata",
      "Quick trip close to the twin cities",
      "Cool mountain breeze in summer"
    ],
    altitudeAdvisory: "At 2,291 meters, the air is cool and pleasant. Perfect weekend getaway."
  },
  {
    id: "shogran",
    title: "Shogran and Siri Paye",
    altitude: "2,362 m",
    altitudeNumber: 2362,
    altitudeSub: "Approx. altitude",
    region: "Khyber Pakhtunkhwa",
    durationDays: 3,
    durationText: "3 days",
    category: "Hill stations",
    pricePKR: 17500,
    headerColor: "#0b322a", // Deep Pine from palette
    difficulty: "Easy to Moderate",
    overview: "A quiet green hill top overlooking the Kaghan valley. From Shogran, jeeps take you up to the grassy meadows of Siri Paye where horses graze.",
    itinerary: [
      { day: "Day 1", title: "Drive to Shogran", desc: "Drive past Balakot to Kiwai, then ride a jeep up the hill to your hotel in Shogran." },
      { day: "Day 2", title: "Siri Lake and Paye Meadows", desc: "Jeep ride up to green pastures. Walk on the grass, ride horses, and watch the clouds float by." },
      { day: "Day 3", title: "Morning Views and Return", desc: "Catch the sunrise over the valley, have breakfast, and return to Islamabad." }
    ],
    highlights: [
      "Open green meadows at Siri Paye",
      "Jeep ride through misty pine trees",
      "Riding friendly hill ponies on the grass",
      "Evening bonfires with warm tea"
    ],
    altitudeAdvisory: "2,362 meters at Shogran and 3,000 meters at Paye. Keep a jacket for the wind."
  },
  {
    id: "lahore",
    title: "Lahore Heritage Walk",
    altitude: "217 m",
    altitudeNumber: 217,
    altitudeSub: "Approx. altitude",
    region: "Punjab",
    durationDays: 3,
    durationText: "3 days",
    category: "Historical",
    pricePKR: 14000,
    headerColor: "#c89868", // Warm Camel from palette
    difficulty: "City Walk",
    overview: "A walking tour through the old walled city of Lahore. See grand Mughal mosques including Badshahi Masjid, ancient royal baths, and famous food streets.",
    itinerary: [
      { day: "Day 1", title: "Wazir Khan Mosque and Old Gates", desc: "Walk through Delhi Gate to the colorful tiles of Wazir Khan Mosque and the Shahi Hammam bath." },
      { day: "Day 2", title: "Lahore Fort and Badshahi Mosque", desc: "Tour the Mirror Palace in Lahore Fort, visit the iconic red sandstone Badshahi Mosque, and have dinner on Fort Road." },
      { day: "Day 3", title: "Shalimar Gardens and Wagah Border", desc: "Walk through Mughal garden fountains and watch the evening flag parade at the border." }
    ],
    highlights: [
      "Iconic red sandstone Badshahi Mosque",
      "Colorful tile work inside Wazir Khan Mosque",
      "Mirror Palace (Sheesh Mahal) in Lahore Fort",
      "Famous street food dinner at Old Anarkali"
    ],
    altitudeAdvisory: "Plains altitude (217 m). Wear comfortable walking shoes."
  },
  {
    id: "karachi",
    title: "Karachi Heritage Tour",
    altitude: "10 m",
    altitudeNumber: 10,
    altitudeSub: "Approx. altitude",
    region: "Sindh",
    durationDays: 3,
    durationText: "3 days",
    category: "Historical",
    pricePKR: 21500,
    headerColor: "#c89868", // Warm Camel from palette
    difficulty: "City Walk",
    overview: "Explore Pakistan's coastal city. Visit the majestic white marble Quaid's Tomb (Mazar-e-Quaid), walk past colonial stone landmarks, feel the Arabian Sea breeze, and eat famous late-night food.",
    itinerary: [
      { day: "Day 1", title: "Quaid's Tomb and Saddar Heritage", desc: "Pay respects at the grand white marble Quaid's Tomb (Mazar-e-Quaid), then visit Empress Market and Frere Hall." },
      { day: "Day 2", title: "Mohatta Palace and Clifton Sea", desc: "Tour the pink stone Mohatta Palace and take an evening boat ride along the beach." },
      { day: "Day 3", title: "Burns Road Food & Seaview", desc: "Taste famous Karachi biryani and rabri on Burns Road, followed by sunset chai by the Arabian Sea." }
    ],
    highlights: [
      "Grand white marble Quaid's Tomb (Mazar-e-Quaid)",
      "Pink stone Mohatta Palace and gardens",
      "Old stone architecture of Frere Hall",
      "Sunset sea breeze and Burns Road street food"
    ],
    altitudeAdvisory: "Sea level (10 m). Warm coastal air. Light cotton clothes work best."
  }
];

// ========================================================
// 2. INCLUSIONS DETAILS (SIMPLE & CLEAR ENGLISH)
// ========================================================
const INCLUSION_DETAILS = {
  "fixed-prices": {
    title: "Fixed prices — No hidden costs",
    body: `
      You pay the exact price shown on the trip card.<br><br>
      <strong>What is covered:</strong><br>
      • Transport (AC van, car, or 4x4 jeep)<br>
      • Clean hotel rooms with private baths<br>
      • Daily breakfast and welcome dinner<br>
      • All road tolls and entry tickets<br><br>
      <strong>Our promise:</strong> No surprise charges on the road.
    `
  },
  "local-guides": {
    title: "Local guides — People from that valley",
    body: `
      Every trip has a guide who knows the local area.<br><br>
      <strong>What they help with:</strong><br>
      • Safe driving routes and weather updates<br>
      • Best local food spots and hidden views<br>
      • Local language and basic first aid
    `
  },
  "small-groups": {
    title: "Small groups — Max 12 people",
    body: `
      Big 40-seat buses make trips slow. Every Trekit group has <strong>12 people max</strong>.<br><br>
      <strong>Benefits:</strong><br>
      • Easy chai and photo stops anytime<br>
      • Extra seat and bag space<br>
      • Relaxed, friendly group vibe
    `
  }
};

// ========================================================
// 2B. DESTINATION IMAGES (HIGH QUALITY UNSPLASH PHOTOGRAPHY)
// ========================================================
const DESTINATION_IMAGES = {
  "hunza": "https://images.unsplash.com/photo-1638295381225-c6cd6a467935?auto=format&fit=crop&w=900&q=80",
  "fairy-meadows": "https://images.unsplash.com/photo-1664872745799-a68029e60a96?auto=format&fit=crop&w=900&q=80",
  "skardu": "https://images.unsplash.com/photo-1521892125404-76a993e24362?auto=format&fit=crop&w=900&q=80",
  "deosai": "https://images.unsplash.com/photo-1782676574951-0ea8e7e0715a?auto=format&fit=crop&w=900&q=80",
  "swat": "https://images.unsplash.com/photo-1649279585660-b29ab13b93a8?auto=format&fit=crop&w=900&q=80",
  "naran": "https://images.unsplash.com/photo-1609313964295-e137bafc56ff?auto=format&fit=crop&w=900&q=80",
  "neelum": "https://images.unsplash.com/photo-1659553761498-6a8728fbf281?auto=format&fit=crop&w=900&q=80",
  "saif-ul-malook": "https://images.unsplash.com/photo-1728997152730-a642eda0ca51?auto=format&fit=crop&w=900&q=80",
  "attabad": "https://images.unsplash.com/photo-1569173112611-52a7cd38bea9?auto=format&fit=crop&w=900&q=80",
  "murree": "https://images.unsplash.com/photo-1584043204475-8cc101d6c77a?auto=format&fit=crop&w=900&q=80",
  "shogran": "https://images.unsplash.com/photo-1680021894513-767689a13ef9?auto=format&fit=crop&w=900&q=80",
  "lahore": "https://images.unsplash.com/photo-1582627367678-bf180d3b128a?auto=format&fit=crop&w=900&q=80",
  "karachi": "https://images.unsplash.com/photo-1611068661807-c850d6a24f62?auto=format&fit=crop&w=900&q=80"
};

// ========================================================
// 3. APPLICATION STATE
// ========================================================
let currentUser = null;
let currentFilter = "all";
let currentSearchTerm = "";
let selectedDestination = null;
let travelerCount = 1;
let userReviews = [];
let currentReviewRating = 5;
let pendingSpinPromo = false;
let pendingCheckout = null;
let activePaymentMethod = "card";
let appliedPromoDiscount = 0;
let appliedPromoCode = "";

// ========================================================
// 4. AUTHENTICATION
// ========================================================
function initAuth() {
  const savedUser = localStorage.getItem("trekit_user");
  if (savedUser) {
    try {
      currentUser = JSON.parse(savedUser);
      showMainInterface();
      return;
    } catch (e) {
      localStorage.removeItem("trekit_user");
    }
  }
  showAuthScreen();
}

function switchAuthTab(mode) {
  const loginTab = document.getElementById("tab-login");
  const signupTab = document.getElementById("tab-signup");
  const loginForm = document.getElementById("login-form");
  const signupForm = document.getElementById("signup-form");
  const subtitle = document.getElementById("auth-subtitle");

  if (mode === "login") {
    loginTab.classList.add("active");
    signupTab.classList.remove("active");
    loginForm.classList.add("active");
    signupForm.classList.remove("active");
    subtitle.textContent = "Welcome back! Sign in to see your trips.";
  } else {
    signupTab.classList.add("active");
    loginTab.classList.remove("active");
    signupForm.classList.add("active");
    loginForm.classList.remove("active");
    subtitle.textContent = "Create an account to start planning your trip.";
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const userName = email.split("@")[0] || "Traveler";
  
  currentUser = {
    name: userName.charAt(0).toUpperCase() + userName.slice(1),
    email: email,
    isGuest: false
  };

  if (document.getElementById("remember-me").checked) {
    localStorage.setItem("trekit_user", JSON.stringify(currentUser));
  }

  showToast(`Welcome back, ${currentUser.name}!`);
  showMainInterface();
}

function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById("signup-name").value.trim();
  const email = document.getElementById("signup-email").value.trim();
  
  currentUser = {
    name: name || "Traveler",
    email: email,
    isGuest: false
  };

  localStorage.setItem("trekit_user", JSON.stringify(currentUser));
  showToast(`Account created! Welcome, ${currentUser.name}!`);
  showMainInterface();
}

function enterAsGuest() {
  currentUser = {
    name: "Guest Explorer",
    email: "guest@trekit.pk",
    isGuest: true
  };
  showToast("Logged in as Guest. Explore trips freely!");
  showMainInterface();
}

function handleLogout() {
  localStorage.removeItem("trekit_user");
  currentUser = null;
  showToast("Logged out. See you soon!");
  showAuthScreen();
}

function showAuthScreen() {
  document.getElementById("auth-screen").classList.remove("hidden");
  document.getElementById("main-interface").classList.add("hidden");
}

function showMainInterface() {
  document.getElementById("auth-screen").classList.add("hidden");
  document.getElementById("main-interface").classList.remove("hidden");
  
  if (currentUser) {
    document.getElementById("header-user-name").textContent = currentUser.name;
    const authorInput = document.getElementById("review-author-name");
    if (authorInput && !currentUser.isGuest) {
      authorInput.value = currentUser.name;
    }
  }

  renderDestinations();
  initReviews();
}

function alertForgotDemo(e) {
  e.preventDefault();
  showToast("Demo login: traveler@trekit.pk with password safar2026");
}

// ========================================================
// 5. DESTINATIONS RENDERING & FILTERING
// ========================================================
function renderDestinations() {
  const grid = document.getElementById("destinations-grid");
  const noResults = document.getElementById("no-results");
  const countBadge = document.getElementById("active-results-count");

  const filtered = DESTINATIONS.filter(item => {
    const matchesCategory = (currentFilter === "all") || (item.category === currentFilter);
    const searchLow = currentSearchTerm.toLowerCase();
    const matchesSearch = !currentSearchTerm || 
      item.title.toLowerCase().includes(searchLow) ||
      item.region.toLowerCase().includes(searchLow) ||
      item.category.toLowerCase().includes(searchLow);
    
    return matchesCategory && matchesSearch;
  });

  countBadge.textContent = `${filtered.length} destination${filtered.length === 1 ? '' : 's'}`;

  if (filtered.length === 0) {
    grid.innerHTML = "";
    noResults.classList.remove("hidden");
    return;
  }

  noResults.classList.add("hidden");

  // Every card's header color comes strictly from the 5-color palette, overlaid with high-res photo
  grid.innerHTML = filtered.map(item => {
    const imgUrl = DESTINATION_IMAGES[item.id] || "";
    return `
    <article class="destination-card" onclick="openDestinationById('${item.id}')" tabindex="0" role="button" aria-label="${item.title}">
      
      <!-- Top Colored Box: Strict Palette Color + Photo Background -->
      <div class="card-altitude-header card-img-header" style="background-image: linear-gradient(to bottom, rgba(11, 50, 42, 0.25), rgba(11, 50, 42, 0.75)), url('${imgUrl}'); background-color: ${item.headerColor};">
        <div class="card-altitude-val">${item.altitude}</div>
        <div class="card-altitude-sub">${item.altitudeSub}</div>
      </div>

      <!-- Card Body -->
      <div class="card-content">
        <h3 class="card-title">${item.title}</h3>
        <p class="card-subtitle">${item.region} · ${item.durationText} · ${item.category}</p>

        <!-- Price & Button -->
        <div class="card-action-row">
          <div class="card-price-wrap">
            <span class="card-price-amount">PKR ${item.pricePKR.toLocaleString()}</span>
            <span class="card-price-unit">per person</span>
          </div>

          <button 
            type="button" 
            class="btn-book-trip" 
            onclick="event.stopPropagation(); openDestinationById('${item.id}', true);"
          >
            Book trip
          </button>
        </div>
      </div>

    </article>
  `}).join("");
}

function filterCategory(category, element) {
  currentFilter = category;
  
  document.querySelectorAll(".pill-btn").forEach(btn => btn.classList.remove("active"));
  if (element) {
    element.classList.add("active");
  }

  renderDestinations();
}

function handleSearchInput(e) {
  currentSearchTerm = e.target.value.trim();
  const clearBtn = document.getElementById("clear-search-btn");
  if (currentSearchTerm.length > 0) {
    clearBtn.classList.remove("hidden");
  } else {
    clearBtn.classList.add("hidden");
  }
  renderDestinations();
}

function handleSearchKey(e) {
  if (e.key === "Enter") {
    triggerSearch();
  }
}

function triggerSearch() {
  const input = document.getElementById("search-input");
  currentSearchTerm = input.value.trim();
  renderDestinations();
  document.getElementById("destinations-section").scrollIntoView({ behavior: "smooth" });
}

function clearSearch() {
  const input = document.getElementById("search-input");
  input.value = "";
  currentSearchTerm = "";
  document.getElementById("clear-search-btn").classList.add("hidden");
  renderDestinations();
}

function resetFilters() {
  currentFilter = "all";
  currentSearchTerm = "";
  document.getElementById("search-input").value = "";
  document.getElementById("clear-search-btn").classList.add("hidden");
  
  const allBtn = document.querySelector('.pill-btn[data-category="all"]');
  filterCategory("all", allBtn);
}

// ========================================================
// 6. DESTINATION DETAILS MODAL
// ========================================================
function openDestinationById(destId, autoScrollToBooking = false) {
  const dest = DESTINATIONS.find(d => d.id === destId);
  if (!dest) return;

  selectedDestination = dest;
  travelerCount = 1;

  // Banner Header color strictly from palette with photo background
  const banner = document.getElementById("modal-banner");
  banner.style.backgroundColor = dest.headerColor;
  const modalImg = DESTINATION_IMAGES[dest.id] || "";
  banner.style.backgroundImage = `linear-gradient(to bottom, rgba(11, 50, 42, 0.6), rgba(11, 50, 42, 0.9)), url('${modalImg}')`;
  banner.style.backgroundSize = "cover";
  banner.style.backgroundPosition = "center";

  document.getElementById("modal-altitude").textContent = `${dest.altitude} ${dest.altitudeSub}`;
  document.getElementById("modal-category").textContent = dest.category;
  document.getElementById("modal-title").textContent = dest.title;
  document.getElementById("modal-location").textContent = `${dest.region} · ${dest.durationText}`;

  document.getElementById("modal-price").textContent = `PKR ${dest.pricePKR.toLocaleString()}`;
  document.getElementById("modal-duration").textContent = `${dest.durationDays} Days`;
  document.getElementById("modal-grade").textContent = dest.difficulty;
  document.getElementById("modal-overview").textContent = dest.overview;
  document.getElementById("modal-altitude-advisory").textContent = dest.altitudeAdvisory;

  // Simple day-by-day itinerary
  const itineraryContainer = document.getElementById("modal-itinerary");
  itineraryContainer.innerHTML = dest.itinerary.map(item => `
    <div class="itinerary-step">
      <div class="step-bullet"></div>
      <div class="step-day-title">${item.day}: ${item.title}</div>
      <div class="step-desc">${item.desc}</div>
    </div>
  `).join("");

  // Highlights list
  const highlightsContainer = document.getElementById("modal-highlights");
  highlightsContainer.innerHTML = dest.highlights.map(hl => `<li>${hl}</li>`).join("");

  // Reset booking form & dynamic pickup office options
  const today = new Date();
  today.setDate(today.getDate() + 10);
  document.getElementById("book-date").value = today.toISOString().split("T")[0];
  document.getElementById("traveler-count-display").textContent = "1";

  const pickupEl = document.getElementById("book-pickup");
  if (pickupEl) {
    const lhrExtra = (dest.id === "lahore") ? "Free" : "+PKR 2,000 / person";
    const khiExtra = (dest.id === "karachi") ? "Free" : "+PKR 3,000 / person";
    let optionsHtml = `
      <option value="Islamabad">Islamabad — F-8 Office (Free)</option>
      <option value="Lahore">Lahore — Johar Town (${lhrExtra})</option>
      <option value="Karachi">Karachi — Bahria Town (${khiExtra})</option>
    `;
    if (dest.category !== "Historical") {
      optionsHtml += `<option value="Local Airport">Direct Airport (Gilgit / Skardu)</option>`;
    }
    pickupEl.innerHTML = optionsHtml;
    if (dest.id === "lahore") pickupEl.value = "Lahore";
    else if (dest.id === "karachi") pickupEl.value = "Karachi";
    else pickupEl.value = "Islamabad";
  }

  updateBookingTotal();

  document.getElementById("destination-modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";

  if (autoScrollToBooking) {
    setTimeout(() => {
      document.querySelector(".modal-booking-box").scrollIntoView({ behavior: "smooth" });
    }, 200);
  }
}

function closeDestinationModal() {
  document.getElementById("destination-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

function changeTravelerCount(delta) {
  travelerCount = Math.max(1, Math.min(12, travelerCount + delta));
  document.getElementById("traveler-count-display").textContent = travelerCount;
  updateBookingTotal();
}

function getPickupFeePerPerson(destId, pickupOffice) {
  if (pickupOffice === "Lahore") {
    return destId === "lahore" ? 0 : 2000;
  }
  if (pickupOffice === "Karachi") {
    return destId === "karachi" ? 0 : 3000;
  }
  return 0;
}

function getPickupOfficeLabel(pickupOffice) {
  if (pickupOffice === "Islamabad") return "F-8 Markaz, Islamabad";
  if (pickupOffice === "Lahore") return "Johar Town, Lahore";
  if (pickupOffice === "Karachi") return "Bahria Town, Karachi";
  if (pickupOffice === "Local Airport") return "Local Airport (Gilgit / Skardu)";
  return pickupOffice || "F-8 Markaz, Islamabad";
}

function updateBookingTotal() {
  if (!selectedDestination) return;
  const pickupEl = document.getElementById("book-pickup");
  const pickupOffice = pickupEl ? pickupEl.value : "Islamabad";
  const pickupPerPerson = getPickupFeePerPerson(selectedDestination.id, pickupOffice);
  const total = (selectedDestination.pricePKR + pickupPerPerson) * travelerCount;
  document.getElementById("booking-total-display").textContent = `PKR ${total.toLocaleString()}`;
}

// ========================================================
// 7. BOOKING SUBMISSION -> CHECKOUT & TICKET VOUCHER
// ========================================================
function handleBookingSubmit(e) {
  e.preventDefault();
  if (!selectedDestination) return;

  const date = document.getElementById("book-date").value;
  const pickup = document.getElementById("book-pickup").value;
  const pickupPerPerson = getPickupFeePerPerson(selectedDestination.id, pickup);
  const total = (selectedDestination.pricePKR + pickupPerPerson) * travelerCount;
  const useSpinPromo = pendingSpinPromo;
  pendingSpinPromo = false;

  const destSnapshot = selectedDestination;
  const countSnapshot = travelerCount;

  closeDestinationModal();
  openCheckoutModal({
    sourceModal: "destination",
    sourceDestId: destSnapshot.id,
    typeLabel: "Standard Safar",
    title: `${destSnapshot.title} (${destSnapshot.durationText})`,
    ticketDestName: destSnapshot.title,
    date: date,
    travelersCount: countSnapshot,
    travelersLabel: `${countSnapshot} Person${countSnapshot > 1 ? 's' : ''}`,
    pickup: getPickupOfficeLabel(pickup),
    baseTotalPKR: total,
    promoAutoCode: useSpinPromo ? "SPIN500" : "",
    travelerDisplayName: currentUser ? currentUser.name : "Traveler"
  });
}

function closeTicketModal() {
  document.getElementById("ticket-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

// ========================================================
// 8. INCLUSIONS MODAL
// ========================================================
function openInclusionDetails(key) {
  const data = INCLUSION_DETAILS[key];
  if (!data) return;

  document.getElementById("inc-modal-title").textContent = data.title;
  document.getElementById("inc-modal-body").innerHTML = data.body;

  document.getElementById("inclusion-modal").classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeInclusionModal() {
  document.getElementById("inclusion-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

function handleModalBackdropClick(event, modalId) {
  if (event.target.id === modalId) {
    if (modalId === "destination-modal") closeDestinationModal();
    if (modalId === "inclusion-modal") closeInclusionModal();
    if (modalId === "ticket-modal") closeTicketModal();
    if (modalId === "quiz-modal") closeQuizModal();
    if (modalId === "hunt-modal") closeHuntModal();
    if (modalId === "mystery-modal") closeMysteryModal();
    if (modalId === "spin-modal") closeSpinModal();
    if (modalId === "checkout-modal") closeCheckoutModal();
  }
}

document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    closeDestinationModal();
    closeInclusionModal();
    closeTicketModal();
    closeQuizModal();
    closeHuntModal();
    closeMysteryModal();
    closeSpinModal();
    closeCheckoutModal();
  }
});

// ========================================================
// 9. TOAST
// ========================================================
let toastTimeout = null;
function showToast(message) {
  const toast = document.getElementById("toast");
  const msgEl = document.getElementById("toast-message");

  msgEl.textContent = message;
  toast.classList.remove("hidden");

  if (toastTimeout) clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add("hidden");
  }, 3500);
}

// ========================================================
// 10. TRAVELER REVIEWS & POST A REVIEW LOGIC
// ========================================================
const INITIAL_REVIEWS = [
  {
    id: "rev-default-1",
    author: "Farhan & Sana",
    city: "Lahore",
    trip: "Hunza Valley",
    rating: 5,
    text: "We took the Hunza 6-day trip. The driver and guide were polite and punctual. The price they quoted was exactly what we paid.",
    date: "2 weeks ago",
    initials: "FS",
    avatarBg: "#265d50",
    isUser: false
  },
  {
    id: "rev-default-2",
    author: "Mustafa Bilal",
    city: "Karachi",
    trip: "Fairy Meadows",
    rating: 5,
    text: "Fairy Meadows jeep road looks scary, but our driver Ali has driven it for 14 years. Felt safe all the way. Beautiful huts and clear stars.",
    date: "1 month ago",
    initials: "MB",
    avatarBg: "#0b322a",
    isUser: false
  },
  {
    id: "rev-default-3",
    author: "Ayesha Khan",
    city: "Islamabad",
    trip: "Skardu and Shangrila",
    rating: 5,
    text: "Small group of 10 people meant we could stop for chai whenever we liked. No rushed bus feeling. Very happy with the service.",
    date: "1 month ago",
    initials: "AK",
    avatarBg: "#c89868",
    isUser: false
  }
];

const RATING_FEEDBACK_TEXTS = {
  1: "1 / 5 — Not satisfied",
  2: "2 / 5 — Could be better",
  3: "3 / 5 — Good safar",
  4: "4 / 5 — Great trip!",
  5: "5 / 5 — Excellent safar!"
};

function loadUserReviews() {
  const saved = localStorage.getItem("trekit_user_reviews");
  if (saved) {
    try {
      userReviews = JSON.parse(saved);
      if (!Array.isArray(userReviews)) userReviews = [];
    } catch (e) {
      userReviews = [];
    }
  } else {
    userReviews = [];
  }
}

function saveUserReviews() {
  localStorage.setItem("trekit_user_reviews", JSON.stringify(userReviews));
}

function populateReviewDestinations() {
  const select = document.getElementById("review-destination-select");
  if (!select) return;

  const currentVal = select.value;
  select.innerHTML = `<option value="" disabled ${!currentVal ? 'selected' : ''}>Select your trip</option>`;

  DESTINATIONS.forEach(dest => {
    const opt = document.createElement("option");
    opt.value = dest.title;
    opt.textContent = `${dest.title} (${dest.durationText})`;
    select.appendChild(opt);
  });

  const customOpt = document.createElement("option");
  customOpt.value = "Custom / Other Safar";
  customOpt.textContent = "Custom / Other Safar";
  select.appendChild(customOpt);

  if (currentVal) {
    select.value = currentVal;
  }
}

function renderStarRating(rating) {
  let starsHtml = "";
  for (let i = 1; i <= 5; i++) {
    starsHtml += `<span class="star-char ${i <= rating ? 'star-filled' : 'star-empty'}">★</span>`;
  }
  return starsHtml;
}

function renderReviews() {
  const grid = document.getElementById("stories-grid");
  const countBadge = document.getElementById("reviews-count");
  const avgScoreEl = document.getElementById("reviews-avg-score");
  const basedOnEl = document.getElementById("reviews-based-on");
  const summaryStarsEl = document.getElementById("reviews-summary-stars");

  const allReviews = [...userReviews, ...INITIAL_REVIEWS];

  if (countBadge) {
    countBadge.textContent = `${allReviews.length} traveler review${allReviews.length === 1 ? '' : 's'}`;
  }

  // Calculate average rating
  if (allReviews.length > 0) {
    const sum = allReviews.reduce((acc, r) => acc + (Number(r.rating) || 5), 0);
    const avg = (sum / allReviews.length).toFixed(1);
    if (avgScoreEl) avgScoreEl.textContent = avg;
    if (basedOnEl) basedOnEl.textContent = `Based on ${allReviews.length} traveler safar ${allReviews.length === 1 ? 'story' : 'stories'}`;
    if (summaryStarsEl) {
      summaryStarsEl.innerHTML = renderStarRating(Math.round(Number(avg)));
    }
  }

  if (!grid) return;

  grid.innerHTML = allReviews.map(item => `
    <article class="story-card" id="card-${item.id}">
      <div>
        <div class="story-top-row">
          <div class="story-stars" aria-label="${item.rating} out of 5 stars">
            ${renderStarRating(item.rating)}
          </div>
          ${item.isUser ? '<span class="badge-user-review">Your Review</span>' : '<span class="badge-verified-safar">Verified Safar</span>'}
        </div>
        <p class="story-text">"${escapeHtml(item.text)}"</p>
      </div>

      <div class="story-card-footer">
        <div class="story-author">
          <div class="author-avatar" style="background-color: ${item.avatarBg || '#265d50'};">
            ${escapeHtml(item.initials || 'TR')}
          </div>
          <div class="author-info">
            <strong>${escapeHtml(item.author)}</strong>
            <span>${escapeHtml(item.city)} · ${escapeHtml(item.trip)}</span>
          </div>
        </div>

        <div class="story-date-row">
          <span class="story-date">${escapeHtml(item.date)}</span>
          ${item.isUser ? `<button type="button" class="btn-delete-review" onclick="deleteUserReview('${item.id}')" title="Delete review">Delete</button>` : ''}
        </div>
      </div>
    </article>
  `).join("");
}

function setReviewRating(rating) {
  currentReviewRating = Math.max(1, Math.min(5, rating));
  const hiddenInput = document.getElementById("review-rating-value");
  if (hiddenInput) hiddenInput.value = currentReviewRating;
  updateStarDisplay(currentReviewRating);
  const feedback = document.getElementById("rating-feedback-text");
  if (feedback) feedback.textContent = RATING_FEEDBACK_TEXTS[currentReviewRating] || `${currentReviewRating} / 5`;
}

function previewRating(rating) {
  updateStarDisplay(rating);
  const feedback = document.getElementById("rating-feedback-text");
  if (feedback) feedback.textContent = RATING_FEEDBACK_TEXTS[rating] || `${rating} / 5`;
}

function resetStarPreview() {
  updateStarDisplay(currentReviewRating);
  const feedback = document.getElementById("rating-feedback-text");
  if (feedback) feedback.textContent = RATING_FEEDBACK_TEXTS[currentReviewRating] || `${currentReviewRating} / 5`;
}

function updateStarDisplay(rating) {
  const starBtns = document.querySelectorAll("#star-rating-selector .star-btn");
  starBtns.forEach(btn => {
    const r = parseInt(btn.getAttribute("data-rating"), 10);
    if (r <= rating) {
      btn.classList.add("active");
    } else {
      btn.classList.remove("active");
    }
  });
}

function handleReviewTextInput(e) {
  const len = e.target.value.length;
  const hint = document.getElementById("review-char-count");
  if (!hint) return;
  if (len < 10) {
    hint.textContent = `Minimum 10 characters (${len} entered)`;
    hint.style.color = "var(--c-text-muted)";
  } else {
    hint.textContent = `${len} characters entered`;
    hint.style.color = "var(--c-forest)";
  }
}

function handleReviewSubmit(e) {
  e.preventDefault();

  const authorInput = document.getElementById("review-author-name");
  const cityInput = document.getElementById("review-author-city");
  const destSelect = document.getElementById("review-destination-select");
  const textInput = document.getElementById("review-text-message");
  const ratingInput = document.getElementById("review-rating-value");

  const author = authorInput ? authorInput.value.trim() : "";
  const city = cityInput ? cityInput.value.trim() : "";
  const trip = destSelect ? destSelect.value : "";
  const text = textInput ? textInput.value.trim() : "";
  const rating = ratingInput ? parseInt(ratingInput.value, 10) : 5;

  if (!author || !city || !trip || !text) {
    showToast("Please fill in your name, city, trip, and review.");
    return;
  }

  if (text.length < 10) {
    showToast("Please write at least 10 characters for your review.");
    return;
  }

  const avatarPalette = ["#0b322a", "#265d50", "#c89868"];
  const chosenColor = avatarPalette[userReviews.length % avatarPalette.length];

  const newReview = {
    id: "rev-user-" + Date.now(),
    author: author,
    city: city,
    trip: trip,
    rating: rating,
    text: text,
    date: "Just now",
    initials: getInitials(author),
    avatarBg: chosenColor,
    isUser: true
  };

  userReviews.unshift(newReview);
  saveUserReviews();
  renderReviews();

  // Reset text and city, keep author if logged in
  textInput.value = "";
  cityInput.value = "";
  destSelect.selectedIndex = 0;
  setReviewRating(5);
  const hint = document.getElementById("review-char-count");
  if (hint) {
    hint.textContent = "Minimum 10 characters";
    hint.style.color = "var(--c-text-muted)";
  }

  if (currentUser && !currentUser.isGuest) {
    authorInput.value = currentUser.name;
  }

  showToast(`Thank you, ${author}! Your review for ${trip} has been posted.`);

  // Scroll to reviews section and highlight the new card
  setTimeout(() => {
    const newCard = document.getElementById(`card-${newReview.id}`);
    if (newCard) {
      newCard.scrollIntoView({ behavior: "smooth", block: "center" });
      newCard.classList.add("new-review-pulse");
      setTimeout(() => newCard.classList.remove("new-review-pulse"), 2600);
    }
  }, 250);
}

function deleteUserReview(reviewId) {
  userReviews = userReviews.filter(r => r.id !== reviewId);
  saveUserReviews();
  renderReviews();
  showToast("Your review has been removed.");
}

function focusReviewForm(e) {
  if (e && e.preventDefault) e.preventDefault();
  const card = document.getElementById("post-review-card");
  if (!card) return;

  card.scrollIntoView({ behavior: "smooth" });

  const authorInput = document.getElementById("review-author-name");
  const textInput = document.getElementById("review-text-message");

  setTimeout(() => {
    if (authorInput && !authorInput.value.trim()) {
      authorInput.focus();
    } else if (textInput) {
      textInput.focus();
    }
  }, 400);
}

function writeReviewForCurrentDestination() {
  if (!selectedDestination) return;
  const tripTitle = selectedDestination.title;
  closeDestinationModal();

  setTimeout(() => {
    const select = document.getElementById("review-destination-select");
    if (select) {
      for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].value === tripTitle || select.options[i].text.includes(tripTitle)) {
          select.selectedIndex = i;
          break;
        }
      }
    }
    focusReviewForm();
  }, 250);
}

function getInitials(name) {
  if (!name) return "TR";
  const clean = name.trim().replace(/&/g, " ").replace(/[^a-zA-Z0-9\s]/g, "");
  const parts = clean.split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "TR";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function escapeHtml(str) {
  if (!str) return "";
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function initReviews() {
  loadUserReviews();
  populateReviewDestinations();

  if (currentUser && !currentUser.isGuest) {
    const authorInput = document.getElementById("review-author-name");
    if (authorInput && !authorInput.value.trim()) {
      authorInput.value = currentUser.name;
    }
  }

  setReviewRating(5);
  renderReviews();
}

// ========================================================
// 11. FUN ZONE: FIND MY TRIP QUIZ (FUN & LOGICAL MATCHER)
// ========================================================
const QUIZ_QUESTIONS = [
  {
    question: "How many days can you vanish without getting fired or expelled?",
    options: [
      {
        emoji: "⚡",
        label: "2–3 Days — Quick weekend recharge",
        sub: "Friday night out, Sunday back",
        scores: { "murree": 4, "shogran": 4, "saif-ul-malook": 3, "lahore": 4, "karachi": 3, "attabad": 3 }
      },
      {
        emoji: "🗓️",
        label: "4 Days — Long-weekend sweet spot",
        sub: "Valleys, rivers & extra trout",
        scores: { "swat": 4, "naran": 4, "neelum": 4, "fairy-meadows": 4 }
      },
      {
        emoji: "🏔️",
        label: "5–6 Days — Full northern switch-off",
        sub: "Out of signal, zero stress",
        scores: { "deosai": 4, "hunza": 4 }
      },
      {
        emoji: "✈️",
        label: "7+ Days — Phone on airplane mode",
        sub: "Palaces, glaciers & high passes",
        scores: { "skardu": 5, "hunza": 3 }
      }
    ]
  },
  {
    question: "Friend says 'bhai bas 15 min walk hai.' What do your legs say?",
    options: [
      {
        emoji: "🚐",
        label: "Zero hiking — Car door to chai stall",
        sub: "Strictly scenic drives & viewpoints",
        scores: { "murree": 4, "attabad": 4, "naran": 3, "karachi": 2 }
      },
      {
        emoji: "🏛️",
        label: "10k city steps for forts & street food",
        sub: "Easy flat walking & sightseeing",
        scores: { "lahore": 4, "karachi": 4, "skardu": 3 }
      },
      {
        emoji: "🐴",
        label: "Light trails & pony rides to a lake",
        sub: "Pine paths & grassy meadows",
        scores: { "saif-ul-malook": 4, "shogran": 4, "swat": 3, "neelum": 4 }
      },
      {
        emoji: "🥾",
        label: "Give me the 3–4 hr steep mountain climb!",
        sub: "No pain, no 8,000m view",
        scores: { "fairy-meadows": 5, "deosai": 4 }
      }
    ]
  },
  {
    question: "Pick the weather that makes you happiest:",
    options: [
      {
        emoji: "🥶",
        label: "Freezing 3,000m+ wind + hot camp noodles",
        sub: "Puffer jacket weather only",
        scores: { "deosai": 4, "fairy-meadows": 4, "saif-ul-malook": 4 }
      },
      {
        emoji: "🌤️",
        label: "Crisp mountain air & sunny balconies",
        sub: "Cool breeze, light sweaters",
        scores: { "hunza": 4, "skardu": 3, "attabad": 3, "naran": 3, "murree": 3, "shogran": 3 }
      },
      {
        emoji: "🌧️",
        label: "Misty green rain & rushing rivers",
        sub: "Lush forest mist & hot chai",
        scores: { "swat": 4, "neelum": 4 }
      },
      {
        emoji: "☀️",
        label: "Warm plains or ocean breeze",
        sub: "No heavy jackets needed",
        scores: { "lahore": 4, "karachi": 5 }
      }
    ]
  },
  {
    question: "Pick ONE dream view to wake up to:",
    options: [
      {
        emoji: "💎",
        label: "Neon turquoise lake & boat cliffs",
        sub: "Zero-filter glacial water",
        scores: { "attabad": 5, "saif-ul-malook": 4, "skardu": 3 }
      },
      {
        emoji: "🏔️",
        label: "Giant snowy peaks & starry night skies",
        sub: "High-altitude wooden huts",
        scores: { "hunza": 4, "fairy-meadows": 4, "deosai": 4 }
      },
      {
        emoji: "🌲",
        label: "Green meadows, waterfalls & pine trees",
        sub: "Chairlifts & cloud valleys",
        scores: { "swat": 4, "neelum": 4, "shogran": 4, "murree": 3, "naran": 3 }
      },
      {
        emoji: "🕌",
        label: "Ancient red-brick domes & walled alleys",
        sub: "Grand heritage & street food",
        scores: { "lahore": 6 }
      },
      {
        emoji: "🌊",
        label: "Golden sunset over crashing ocean waves",
        sub: "Salty sea breeze & late-night eats",
        scores: { "karachi": 6 }
      }
    ]
  },
  {
    question: "Google Maps adds 2 hours to the drive. Your squad reaction:",
    options: [
      {
        emoji: "☕",
        label: "Dhaba dhoodh patti chai & pakoras!",
        sub: "Roadside Coke Studio jam",
        scores: { "naran": 4, "swat": 3, "murree": 3 }
      },
      {
        emoji: "🍰",
        label: "Calm window views & fresh walnut cake",
        sub: "Smooth highway, zero hurry",
        scores: { "hunza": 4, "skardu": 3, "attabad": 3 }
      },
      {
        emoji: "🎲",
        label: "Campfire trivia under the stars",
        sub: "Off-grid wilderness mode",
        scores: { "deosai": 4, "fairy-meadows": 3, "neelum": 3, "shogran": 3 }
      },
      {
        emoji: "🥘",
        label: "Skip the highway — straight to city food!",
        sub: "More Nihari, less van",
        scores: { "lahore": 4, "karachi": 4 }
      }
    ]
  },
  {
    question: "Your wallet opens one eye. Comfortable budget per person?",
    options: [
      {
        emoji: "💸",
        label: "Under PKR 18,500",
        sub: "Smart short-break value",
        scores: { "murree": 4, "lahore": 4, "shogran": 4, "naran": 3 }
      },
      {
        emoji: "💵",
        label: "PKR 19,000 – 25,000",
        sub: "Balanced lakes, valleys & cities",
        scores: { "saif-ul-malook": 4, "karachi": 4, "swat": 4, "neelum": 4 }
      },
      {
        emoji: "🚙",
        label: "PKR 28,000 – 35,000",
        sub: "4x4 jeeps & bucket-list heights",
        scores: { "fairy-meadows": 4, "attabad": 4, "deosai": 4 }
      },
      {
        emoji: "👑",
        label: "PKR 38,000+",
        sub: "Grand northern expedition",
        scores: { "hunza": 4, "skardu": 5 }
      }
    ]
  }
];

let currentQuizStep = 0;
let quizScores = {};
let quizMatchedDestination = null;

function openQuizModal() {
  currentQuizStep = 0;
  quizScores = {};
  quizMatchedDestination = null;
  const stepView = document.getElementById("quiz-step-view");
  const resultView = document.getElementById("quiz-result");
  if (stepView) stepView.classList.remove("hidden");
  if (resultView) resultView.classList.add("hidden");
  renderQuizStep();
  const modal = document.getElementById("quiz-modal");
  if (modal) modal.classList.remove("hidden");
}

function closeQuizModal() {
  const modal = document.getElementById("quiz-modal");
  if (modal) modal.classList.add("hidden");
}

function renderQuizStep() {
  const qData = QUIZ_QUESTIONS[currentQuizStep];
  const stepPill = document.getElementById("quiz-step-pill");
  const questionEl = document.getElementById("quiz-question");
  const progressFill = document.getElementById("quiz-progress-fill");
  const optionsWrap = document.getElementById("quiz-options-wrap");

  if (stepPill) stepPill.textContent = `Question ${currentQuizStep + 1} of ${QUIZ_QUESTIONS.length}`;
  if (questionEl) questionEl.textContent = qData.question;
  if (progressFill) progressFill.style.width = `${((currentQuizStep + 1) / QUIZ_QUESTIONS.length) * 100}%`;

  if (optionsWrap) {
    optionsWrap.scrollTop = 0;
    optionsWrap.innerHTML = qData.options.map((opt, idx) => `
      <button type="button" class="quiz-option-btn" onclick="selectQuizOption(${idx})">
        <span class="quiz-option-emoji">${opt.emoji}</span>
        <div class="quiz-option-text">
          <span class="quiz-option-label">${escapeHtml(opt.label)}</span>
          <span class="quiz-option-sub">${escapeHtml(opt.sub)}</span>
        </div>
      </button>
    `).join("");
  }
}

function selectQuizOption(index) {
  const qData = QUIZ_QUESTIONS[currentQuizStep];
  const opt = qData.options[index];

  for (const [destId, points] of Object.entries(opt.scores)) {
    quizScores[destId] = (quizScores[destId] || 0) + points;
  }

  currentQuizStep++;
  if (currentQuizStep < QUIZ_QUESTIONS.length) {
    renderQuizStep();
  } else {
    showQuizResult();
  }
}

function showQuizResult() {
  let bestDestId = "hunza";
  let maxScore = -1;

  for (const [destId, score] of Object.entries(quizScores)) {
    if (score > maxScore) {
      maxScore = score;
      bestDestId = destId;
    }
  }

  const dest = DESTINATIONS.find(d => d.id === bestDestId) || DESTINATIONS[0];
  quizMatchedDestination = dest;

  const PERSONALITY_MAP = {
    "hunza": { personality: "The Serene Valley Dreamer", emoji: "🌸" },
    "fairy-meadows": { personality: "The Summit Seeker", emoji: "🏔️" },
    "skardu": { personality: "The High Plateau Pioneer", emoji: "🦅" },
    "deosai": { personality: "The Wilderness Nomad", emoji: "🐻" },
    "swat": { personality: "The Emerald Valley Wanderer", emoji: "🌿" },
    "naran": { personality: "The Classic Riverside Roamer", emoji: "🏞️" },
    "neelum": { personality: "The Alpine Forest Mystic", emoji: "🌲" },
    "saif-ul-malook": { personality: "The Fairy Tale Chaser", emoji: "🧚" },
    "attabad": { personality: "The Glacial Lake Voyager", emoji: "🚤" },
    "murree": { personality: "The Cozy Pine Relaxer", emoji: "☕" },
    "shogran": { personality: "The Cloud Meadow Soul", emoji: "☁️" },
    "lahore": { personality: "The Royal Heritage Gourmet", emoji: "🕌" },
    "karachi": { personality: "The Coastal Horizon Seeker", emoji: "🌊" }
  };

  const meta = PERSONALITY_MAP[dest.id] || { personality: "The Curious Traveler", emoji: "🧭" };

  const stepView = document.getElementById("quiz-step-view");
  const resultView = document.getElementById("quiz-result");
  if (stepView) stepView.classList.add("hidden");
  if (resultView) resultView.classList.remove("hidden");

  const emojiEl = document.getElementById("quiz-result-emoji");
  const persEl = document.getElementById("quiz-result-personality");
  const destEl = document.getElementById("quiz-result-destination");
  const detailsEl = document.getElementById("quiz-result-details");
  const priceEl = document.getElementById("quiz-stat-price");
  const durationEl = document.getElementById("quiz-stat-duration");
  const gradeEl = document.getElementById("quiz-stat-grade");

  if (emojiEl) emojiEl.textContent = meta.emoji;
  if (persEl) persEl.textContent = meta.personality;
  if (destEl) destEl.textContent = dest.title;
  if (detailsEl) detailsEl.textContent = `Matched to your ${dest.durationDays}-day window, PKR ${dest.pricePKR.toLocaleString()} budget, and ${dest.difficulty.toLowerCase()} pace — ${dest.overview}`;

  if (priceEl) priceEl.textContent = `PKR ${dest.pricePKR.toLocaleString()}`;
  if (durationEl) durationEl.textContent = `${dest.durationDays} Days`;
  if (gradeEl) gradeEl.textContent = dest.difficulty;
}

function bookQuizDestination() {
  if (quizMatchedDestination) {
    closeQuizModal();
    openDestinationById(quizMatchedDestination.id, true);
  }
}

function resetQuiz() {
  openQuizModal();
}

// ========================================================
// 12. FUN ZONE: THE HIKE MYSTERY TRAILS & CASHBACK CHALLENGE
// ========================================================
const HUNT_TRAILS = {
  "mushkpuri": {
    id: "mushkpuri",
    title: "Miran Jani & Mushkpuri Ridge",
    region: "Galyat",
    altitude: "2,800 m",
    pricePKR: 8500,
    duration: "1 Day Guided Quest"
  },
  "passu": {
    id: "passu",
    title: "Passu Glacier & Suspension Bridges",
    region: "Hunza",
    altitude: "2,600 m",
    pricePKR: 15000,
    duration: "2 Days Guided Quest"
  },
  "fairymeadows": {
    id: "fairymeadows",
    title: "Fairy Meadows to Nanga Parbat Base",
    region: "Diamer",
    altitude: "3,300 m",
    pricePKR: 24000,
    duration: "3 Days Guided Quest"
  },
  "siripaye": {
    id: "siripaye",
    title: "Siri Paye Ridge & Makra Pass",
    region: "Kaghan",
    altitude: "3,000 m",
    pricePKR: 11500,
    duration: "2 Days Guided Quest"
  }
};

let selectedHuntTrailId = "mushkpuri";

function openHuntModal() {
  const modal = document.getElementById("hunt-modal");
  if (modal) modal.classList.remove("hidden");
  selectHuntTrail(selectedHuntTrailId);
}

function closeHuntModal() {
  const modal = document.getElementById("hunt-modal");
  if (modal) modal.classList.add("hidden");
}

function selectHuntTrail(trailId) {
  selectedHuntTrailId = trailId;
  const trail = HUNT_TRAILS[trailId];
  if (!trail) return;

  ["mushkpuri", "passu", "fairymeadows", "siripaye"].forEach(id => {
    const card = document.getElementById(`trail-card-${id}`);
    if (card) {
      if (id === trailId) card.classList.add("selected");
      else card.classList.remove("selected");
    }
  });

  const titleEl = document.getElementById("hunt-selected-trail-title");
  if (titleEl) titleEl.textContent = `${trail.title} (${trail.duration})`;

  updateHuntBookingTotal();
}

function updateHuntBookingTotal() {
  const trail = HUNT_TRAILS[selectedHuntTrailId] || HUNT_TRAILS["mushkpuri"];
  const hikersInput = document.getElementById("hunt-book-hikers");
  const pickupInput = document.getElementById("hunt-book-pickup");
  const hikers = hikersInput ? Math.max(1, parseInt(hikersInput.value, 10) || 1) : 1;
  const pickupOffice = pickupInput ? pickupInput.value : "Islamabad";
  const pickupFee = getPickupFeePerPerson(trail.id, pickupOffice);
  const total = (trail.pricePKR + pickupFee) * hikers;

  const totalEl = document.getElementById("hunt-summary-total-price");
  if (totalEl) totalEl.textContent = `PKR ${total.toLocaleString()}`;
}

function handleHuntBookingSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById("hunt-book-name");
  const phoneInput = document.getElementById("hunt-book-phone");
  const hikersInput = document.getElementById("hunt-book-hikers");
  const dateInput = document.getElementById("hunt-book-date");
  const pickupInput = document.getElementById("hunt-book-pickup");

  const name = nameInput ? nameInput.value.trim() : (currentUser ? currentUser.name : "Explorer");
  const phone = phoneInput ? phoneInput.value.trim() : "";
  const hikers = hikersInput ? Math.max(1, parseInt(hikersInput.value, 10) || 1) : 1;
  const date = dateInput ? dateInput.value : "Upcoming Weekend";
  const pickupOffice = pickupInput ? pickupInput.value : "Islamabad";
  const trail = HUNT_TRAILS[selectedHuntTrailId] || HUNT_TRAILS["mushkpuri"];
  const pickupFee = getPickupFeePerPerson(trail.id, pickupOffice);
  const totalPKR = (trail.pricePKR + pickupFee) * hikers;

  closeHuntModal();
  openCheckoutModal({
    sourceModal: "hunt",
    typeLabel: "The Hike · 1st Group Cashback",
    title: `${trail.title} (${trail.duration})`,
    ticketDestName: `Hike Quest: ${trail.title}`,
    date: date,
    travelersCount: hikers,
    travelersLabel: `${hikers} Hiker${hikers > 1 ? 's' : ''}`,
    pickup: getPickupOfficeLabel(pickupOffice),
    baseTotalPKR: totalPKR,
    travelerDisplayName: name,
    onSuccess: (txInfo) => {
      const booking = {
        trailId: trail.id,
        trailName: trail.title,
        customerName: name,
        phone: phone,
        hikers: hikers,
        date: date,
        totalPKR: txInfo.finalAmount,
        paymentMethod: txInfo.paymentMethodLabel,
        txId: txInfo.txId,
        cashbackRule: "First group to complete wins 100% cashback",
        bookedAt: new Date().toISOString()
      };
      const existing = JSON.parse(localStorage.getItem("trekit_hike_bookings") || "[]");
      existing.push(booking);
      localStorage.setItem("trekit_hike_bookings", JSON.stringify(existing));
      showToast(`🧗‍♂️ Quest Confirmed (${txInfo.refCode})! 1st group to solve all 5 eggs wins 100% cashback!`);
    }
  });
}

// ========================================================
// 13. FUN ZONE: SURPRISE SAFAR (MYSTERY DESTINATION TRIP)
// ========================================================
const MYSTERY_TIERS = {
  "budget": {
    id: "budget",
    title: "Budget Wanderer",
    pricePKR: 14000,
    desc: "2-3 Days Quick Getaway (Pine Valleys & Hill Stations)"
  },
  "classic": {
    id: "classic",
    title: "Classic Safar",
    pricePKR: 24000,
    desc: "4 Days Deep Valley Adventure (Alpine Lakes & Terraces)"
  },
  "expedition": {
    id: "expedition",
    title: "Grand Expedition",
    pricePKR: 38000,
    desc: "5-6 Days Remote High Altitude Expedition"
  }
};

let selectedMysteryTierId = "budget";

function openMysteryModal() {
  const modal = document.getElementById("mystery-modal");
  if (modal) modal.classList.remove("hidden");
  selectMysteryTier(selectedMysteryTierId);
}

function closeMysteryModal() {
  const modal = document.getElementById("mystery-modal");
  if (modal) modal.classList.add("hidden");
}

function selectMysteryTier(tierId) {
  selectedMysteryTierId = tierId;
  const tier = MYSTERY_TIERS[tierId];
  if (!tier) return;

  ["budget", "classic", "expedition"].forEach(id => {
    const card = document.getElementById(`tier-card-${id}`);
    if (card) {
      if (id === tierId) card.classList.add("selected");
      else card.classList.remove("selected");
    }
  });

  const titleEl = document.getElementById("mystery-summary-tier-title");
  if (titleEl) titleEl.textContent = `${tier.title} (PKR ${tier.pricePKR.toLocaleString()} / person)`;

  updateMysteryBookingTotal();
}

function updateMysteryBookingTotal() {
  const tier = MYSTERY_TIERS[selectedMysteryTierId] || MYSTERY_TIERS["budget"];
  const travelersInput = document.getElementById("mystery-book-travelers");
  const pickupInput = document.getElementById("mystery-book-pickup");
  const travelers = travelersInput ? Math.max(1, parseInt(travelersInput.value, 10) || 1) : 1;
  const pickupOffice = pickupInput ? pickupInput.value : "Islamabad";
  const pickupFee = getPickupFeePerPerson("mystery", pickupOffice);
  const total = (tier.pricePKR + pickupFee) * travelers;

  const totalEl = document.getElementById("mystery-summary-total-price");
  if (totalEl) totalEl.textContent = `PKR ${total.toLocaleString()}`;
}

function handleMysteryBookingSubmit(e) {
  e.preventDefault();
  const nameInput = document.getElementById("mystery-book-name");
  const phoneInput = document.getElementById("mystery-book-phone");
  const travelersInput = document.getElementById("mystery-book-travelers");
  const dateInput = document.getElementById("mystery-book-date");
  const pickupInput = document.getElementById("mystery-book-pickup");

  const name = nameInput ? nameInput.value.trim() : (currentUser ? currentUser.name : "Traveler");
  const phone = phoneInput ? phoneInput.value.trim() : "";
  const travelers = travelersInput ? Math.max(1, parseInt(travelersInput.value, 10) || 1) : 1;
  const date = dateInput ? dateInput.value : "Upcoming Weekend";
  const pickupOffice = pickupInput ? pickupInput.value : "Islamabad";
  const tier = MYSTERY_TIERS[selectedMysteryTierId] || MYSTERY_TIERS["budget"];
  const pickupFee = getPickupFeePerPerson("mystery", pickupOffice);
  const totalPKR = (tier.pricePKR + pickupFee) * travelers;

  closeMysteryModal();
  openCheckoutModal({
    sourceModal: "mystery",
    typeLabel: "Surprise Safar (Mystery Trip)",
    title: `Surprise Safar — ${tier.title}`,
    ticketDestName: `Surprise Safar (${tier.title})`,
    date: date,
    travelersCount: travelers,
    travelersLabel: `${travelers} Traveler${travelers > 1 ? 's' : ''}`,
    pickup: getPickupOfficeLabel(pickupOffice),
    baseTotalPKR: totalPKR,
    travelerDisplayName: name,
    onSuccess: (txInfo) => {
      const booking = {
        tierId: tier.id,
        tierName: tier.title,
        customerName: name,
        phone: phone,
        travelers: travelers,
        date: date,
        totalPKR: txInfo.finalAmount,
        paymentMethod: txInfo.paymentMethodLabel,
        txId: txInfo.txId,
        bookedAt: new Date().toISOString()
      };
      const existing = JSON.parse(localStorage.getItem("trekit_mystery_bookings") || "[]");
      existing.push(booking);
      localStorage.setItem("trekit_mystery_bookings", JSON.stringify(existing));
      showToast(`🎁 Surprise Safar Paid (${txInfo.refCode})! Packing clues arrive 48h prior.`);
    }
  });
}

// ========================================================
// 14. FUN ZONE: CAN'T DECIDE? SPIN THE WHEEL
// ========================================================
let isWheelSpinning = false;
let currentWheelAngle = 0;
let spinWinnerDestination = null;

const WHEEL_PALETTE = [
  "#0b322a", // Deep Pine
  "#265d50", // Forest Teal
  "#c89868", // Warm Camel
  "#164b3f", // Mid Forest
  "#dfa467", // Warm Gold
  "#07221c", // Dark Pine
  "#2f7363", // Light Teal
  "#b08050"  // Deep Camel
];

function openSpinModal() {
  const modal = document.getElementById("spin-modal");
  if (modal) modal.classList.remove("hidden");
  const res = document.getElementById("spin-result-box");
  if (res) res.classList.add("hidden");
  drawWheel();
}

function closeSpinModal() {
  const modal = document.getElementById("spin-modal");
  if (modal) modal.classList.add("hidden");
}

const WHEEL_LABELS = {
  "hunza": "Hunza Valley",
  "fairy-meadows": "Fairy Meadows",
  "skardu": "Skardu",
  "deosai": "Deosai Plains",
  "swat": "Swat & Kalam",
  "naran": "Naran Kaghan",
  "neelum": "Neelum Valley",
  "saif-ul-malook": "Saif-ul-Malook",
  "attabad": "Attabad Lake",
  "murree": "Murree Hills",
  "shogran": "Shogran",
  "lahore": "Lahore",
  "karachi": "Karachi"
};

function drawWheel() {
  const canvas = document.getElementById("wheel-canvas");
  if (!canvas) return;

  // Render at 2x resolution for crisp text & lines
  const logicalSize = 360;
  if (canvas.width !== logicalSize * 2) {
    canvas.width = logicalSize * 2;
    canvas.height = logicalSize * 2;
  }

  const ctx = canvas.getContext("2d");
  ctx.save();
  ctx.scale(2, 2);

  const center = logicalSize / 2;
  const radius = center - 12;
  const total = DESTINATIONS.length;
  const arc = (2 * Math.PI) / total;

  ctx.clearRect(0, 0, logicalSize, logicalSize);

  // Draw outer bezel ring
  ctx.beginPath();
  ctx.arc(center, center, radius + 8, 0, 2 * Math.PI);
  ctx.fillStyle = "#0b322a";
  ctx.fill();

  DESTINATIONS.forEach((dest, i) => {
    const angle = currentWheelAngle + i * arc;
    const sliceColor = WHEEL_PALETTE[i % WHEEL_PALETTE.length];
    const isLightSlice = (sliceColor === "#c89868" || sliceColor === "#dfa467");

    ctx.beginPath();
    ctx.fillStyle = sliceColor;
    ctx.moveTo(center, center);
    ctx.arc(center, center, radius, angle, angle + arc);
    ctx.lineTo(center, center);
    ctx.fill();

    ctx.strokeStyle = "rgba(255,255,255,0.28)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Destination label
    ctx.save();
    ctx.translate(center, center);
    ctx.rotate(angle + arc / 2);
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    ctx.fillStyle = isLightSlice ? "#0b322a" : "#ffffff";
    ctx.font = "700 10.5px 'Plus Jakarta Sans', sans-serif";
    if (!isLightSlice) {
      ctx.shadowColor = "rgba(0,0,0,0.45)";
      ctx.shadowBlur = 2;
    }
    const labelText = WHEEL_LABELS[dest.id] || dest.title.split(" ")[0];
    ctx.fillText(labelText, radius - 14, 0);
    ctx.restore();
  });

  // Outer golden border & decorative rim studs
  ctx.beginPath();
  ctx.arc(center, center, radius, 0, 2 * Math.PI);
  ctx.strokeStyle = "#dfa467";
  ctx.lineWidth = 4;
  ctx.stroke();

  DESTINATIONS.forEach((_, i) => {
    const pegAngle = currentWheelAngle + i * arc;
    const pegX = center + (radius + 4) * Math.cos(pegAngle);
    const pegY = center + (radius + 4) * Math.sin(pegAngle);
    ctx.beginPath();
    ctx.arc(pegX, pegY, 2.2, 0, 2 * Math.PI);
    ctx.fillStyle = "#dcd5cb";
    ctx.fill();
  });

  // Subtle center collar under the SPIN button
  ctx.beginPath();
  ctx.arc(center, center, 40, 0, 2 * Math.PI);
  ctx.fillStyle = "rgba(11, 50, 42, 0.25)";
  ctx.fill();

  ctx.restore();
}

function spinTheWheel() {
  if (isWheelSpinning) return;
  isWheelSpinning = true;

  const spinBtn = document.getElementById("btn-spin-wheel");
  if (spinBtn) spinBtn.disabled = true;
  const res = document.getElementById("spin-result-box");
  if (res) res.classList.add("hidden");

  // Spin 6 to 9 full rotations + random slice
  const extraRotations = (6 + Math.random() * 3) * 2 * Math.PI;
  const startAngle = currentWheelAngle;
  const targetAngle = startAngle + extraRotations;
  const duration = 4200;
  const startTime = performance.now();

  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  function animate(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const ease = easeOutCubic(progress);

    currentWheelAngle = startAngle + (targetAngle - startAngle) * ease;
    drawWheel();

    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      isWheelSpinning = false;
      if (spinBtn) spinBtn.disabled = false;
      determineWheelWinner();
    }
  }

  requestAnimationFrame(animate);
}

function determineWheelWinner() {
  const total = DESTINATIONS.length;
  const arc = (2 * Math.PI) / total;

  // Pointer is at the top (3*PI / 2)
  const normalized = (currentWheelAngle % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  const pointerAngle = (3 * Math.PI / 2 - normalized + 2 * Math.PI) % (2 * Math.PI);
  const winningIndex = Math.floor(pointerAngle / arc) % total;

  const winner = DESTINATIONS[winningIndex] || DESTINATIONS[0];
  spinWinnerDestination = winner;

  const resultBox = document.getElementById("spin-result-box");
  const popupNameEl = document.getElementById("spin-winner-popup-name");
  const nameEl = document.getElementById("spin-winner-name");
  const descEl = document.getElementById("spin-winner-desc");
  const imgEl = document.getElementById("spin-winner-img");

  if (popupNameEl) popupNameEl.textContent = winner.title;
  if (nameEl) nameEl.textContent = winner.title;
  if (descEl) descEl.textContent = `PKR ${winner.pricePKR.toLocaleString()} · ${winner.durationText} · ${winner.region}`;
  if (imgEl) {
    const imgUrl = DESTINATION_IMAGES[winner.id] || "";
    imgEl.style.backgroundImage = `url('${imgUrl}')`;
  }

  if (resultBox) {
    resultBox.classList.remove("hidden");
    setTimeout(() => {
      resultBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 80);
  }
  showToast(`🎯 Wheel stopped on ${winner.title}! Use code SPIN500 at checkout!`);
}

function viewSpinDetails() {
  if (spinWinnerDestination) {
    closeSpinModal();
    openDestinationById(spinWinnerDestination.id, false);
  }
}

function bookSpinWinner() {
  if (spinWinnerDestination) {
    pendingSpinPromo = true;
    closeSpinModal();
    openDestinationById(spinWinnerDestination.id, true);
  }
}

function spinAgain() {
  spinTheWheel();
}

// ========================================================
// 15. SECURE CHECKOUT & PAYMENT METHOD GATEWAY
// ========================================================
function openCheckoutModal(bookingData) {
  pendingCheckout = bookingData;
  appliedPromoDiscount = 0;
  appliedPromoCode = "";

  const badgeEl = document.getElementById("checkout-badge");
  const titleEl = document.getElementById("checkout-summary-title");
  const dateEl = document.getElementById("checkout-summary-date");
  const travelersEl = document.getElementById("checkout-summary-travelers");
  const pickupEl = document.getElementById("checkout-summary-pickup");
  const promoInput = document.getElementById("checkout-promo-input");
  const promoFeedback = document.getElementById("promo-feedback-text");
  const emailInput = document.getElementById("checkout-contact-email");

  if (badgeEl) badgeEl.textContent = bookingData.typeLabel || "Standard Safar";
  if (titleEl) titleEl.textContent = bookingData.title;
  if (dateEl) dateEl.textContent = bookingData.date || "Upcoming Departure";
  if (travelersEl) travelersEl.textContent = bookingData.travelersLabel || "1 Person";
  if (pickupEl) pickupEl.textContent = bookingData.pickup || "Islamabad";

  if (promoFeedback) {
    promoFeedback.textContent = "";
    promoFeedback.classList.add("hidden");
  }

  if (promoInput) {
    promoInput.value = bookingData.promoAutoCode || "";
    if (bookingData.promoAutoCode) {
      applyPromoCode(true);
    }
  }

  if (emailInput && currentUser && !currentUser.isGuest && currentUser.email) {
    emailInput.value = currentUser.email;
  }

  updateCheckoutTotalUI();
  switchPaymentMethod("card");

  const modal = document.getElementById("checkout-modal");
  if (modal) {
    modal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }
}

function closeCheckoutModal() {
  const modal = document.getElementById("checkout-modal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function goBackFromCheckout() {
  const source = pendingCheckout ? pendingCheckout.sourceModal : null;
  const destId = pendingCheckout ? pendingCheckout.sourceDestId : null;
  closeCheckoutModal();

  if (source === "destination" && destId) {
    openDestinationById(destId, true);
  } else if (source === "hunt") {
    openHuntModal();
  } else if (source === "mystery") {
    openMysteryModal();
  }
}

function updateCheckoutTotalUI() {
  if (!pendingCheckout) return;
  const base = pendingCheckout.baseTotalPKR || 0;
  const finalAmount = Math.max(0, base - appliedPromoDiscount);

  const strikeEl = document.getElementById("checkout-discount-display");
  const finalEl = document.getElementById("checkout-final-amount");
  const btnTextEl = document.getElementById("btn-checkout-text");

  if (strikeEl) {
    if (appliedPromoDiscount > 0) {
      strikeEl.textContent = `PKR ${base.toLocaleString()}`;
      strikeEl.classList.remove("hidden");
    } else {
      strikeEl.textContent = "";
      strikeEl.classList.add("hidden");
    }
  }

  if (finalEl) finalEl.textContent = `PKR ${finalAmount.toLocaleString()}`;
  if (btnTextEl) btnTextEl.textContent = `Pay & Confirm Booking (PKR ${finalAmount.toLocaleString()}) 🔒`;
}

function switchPaymentMethod(method) {
  activePaymentMethod = method;
  const methods = ["card", "bank", "wallet"];

  methods.forEach(m => {
    const tab = document.getElementById(`tab-payment-${m}`);
    const view = document.getElementById(`view-payment-${m}`);
    if (tab) {
      if (m === method) tab.classList.add("active");
      else tab.classList.remove("active");
    }
    if (view) {
      if (m === method) view.classList.remove("hidden");
      else view.classList.add("hidden");
    }
  });

  // Dynamically toggle required attributes on visible payment inputs
  const cardFields = ["card-holder-name", "card-number", "card-expiry", "card-cvv"];
  const bankFields = ["bank-sender-name", "bank-ref-number"];
  const walletFields = ["wallet-account-num", "wallet-cnic"];

  cardFields.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.required = (method === "card");
  });
  bankFields.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.required = (method === "bank");
  });
  walletFields.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.required = (method === "wallet");
  });
}

function formatCardNumber(input) {
  let digits = input.value.replace(/\D/g, "").substring(0, 16);
  let groups = digits.match(/.{1,4}/g);
  input.value = groups ? groups.join(" ") : digits;
}

function formatCardExpiry(input) {
  let digits = input.value.replace(/\D/g, "").substring(0, 4);
  if (digits.length >= 3) {
    input.value = digits.substring(0, 2) + "/" + digits.substring(2);
  } else {
    input.value = digits;
  }
}

function applyPromoCode(silent = false) {
  const inputEl = document.getElementById("checkout-promo-input");
  const feedbackEl = document.getElementById("promo-feedback-text");
  if (!inputEl || !pendingCheckout) return;

  const code = inputEl.value.trim().toUpperCase();
  if (code === "SPIN500" || code === "TREKIT500") {
    appliedPromoDiscount = Math.min(500, pendingCheckout.baseTotalPKR);
    appliedPromoCode = code;
    if (feedbackEl) {
      feedbackEl.textContent = `✓ Code ${code} applied! PKR ${appliedPromoDiscount.toLocaleString()} off your trip.`;
      feedbackEl.style.color = "var(--c-forest)";
      feedbackEl.classList.remove("hidden");
    }
    if (!silent) showToast(`🎁 Promo ${code} applied! PKR 500 saved.`);
  } else if (code === "") {
    appliedPromoDiscount = 0;
    appliedPromoCode = "";
    if (feedbackEl) feedbackEl.classList.add("hidden");
  } else {
    appliedPromoDiscount = 0;
    appliedPromoCode = "";
    if (feedbackEl) {
      feedbackEl.textContent = `Invalid code "${code}". Try SPIN500 from the Spin Wheel!`;
      feedbackEl.style.color = "#b84040";
      feedbackEl.classList.remove("hidden");
    }
  }
  updateCheckoutTotalUI();
}

function copyIbanToClipboard() {
  const ibanText = "PK64MEZN0001000123456789 (Meezan Bank - Trekit Travels Pvt. Ltd.)";
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText("PK64MEZN0001000123456789").then(() => {
      showToast("📋 IBAN copied: PK64MEZN0001000123456789");
    }).catch(() => {
      showToast(`📋 Copy IBAN: ${ibanText}`);
    });
  } else {
    showToast(`📋 Copy IBAN: ${ibanText}`);
  }
}

function processPaymentSubmit(event) {
  event.preventDefault();
  if (!pendingCheckout) return;

  let paymentMethodLabel = "Debit / Credit Card";
  if (activePaymentMethod === "card") {
    const num = (document.getElementById("card-number")?.value || "").replace(/\s/g, "");
    const last4 = num.slice(-4) || "4242";
    paymentMethodLabel = `Debit/Credit Card (•••• ${last4})`;
  } else if (activePaymentMethod === "bank") {
    const bank = document.getElementById("bank-sender-bank")?.value || "Bank Transfer";
    const ref = document.getElementById("bank-ref-number")?.value.trim() || "IBFT";
    paymentMethodLabel = `Online Transfer (${bank} · ${ref})`;
  } else if (activePaymentMethod === "wallet") {
    const provider = document.getElementById("wallet-provider")?.value || "Mobile Wallet";
    const mobile = document.getElementById("wallet-account-num")?.value.trim() || "";
    paymentMethodLabel = `Mobile Wallet (${provider}${mobile ? " · " + mobile : ""})`;
  }

  const finalAmount = Math.max(0, (pendingCheckout.baseTotalPKR || 0) - appliedPromoDiscount);
  const refCode = "#TRK-" + Math.floor(10000 + Math.random() * 90000);
  const txId = "TXN-" + Math.floor(10000000 + Math.random() * 90000000);

  // Populate Safar Pass Ticket Modal
  const elRef = document.getElementById("ticket-ref-code");
  const elDest = document.getElementById("ticket-dest-name");
  const elUser = document.getElementById("ticket-user-name");
  const elDate = document.getElementById("ticket-departure-date");
  const elParty = document.getElementById("ticket-party-size");
  const elPickup = document.getElementById("ticket-pickup-loc");
  const elCost = document.getElementById("ticket-total-cost");
  const elMethod = document.getElementById("ticket-payment-method");
  const elStatus = document.getElementById("ticket-payment-status");
  const elTx = document.getElementById("ticket-tx-id");

  if (elRef) elRef.textContent = refCode;
  if (elDest) elDest.textContent = pendingCheckout.ticketDestName || pendingCheckout.title;
  if (elUser) elUser.textContent = pendingCheckout.travelerDisplayName || (currentUser ? currentUser.name : "Traveler");
  if (elDate) elDate.textContent = pendingCheckout.date;
  if (elParty) elParty.textContent = pendingCheckout.travelersLabel;
  if (elPickup) elPickup.textContent = pendingCheckout.pickup;
  if (elCost) elCost.textContent = `PKR ${finalAmount.toLocaleString()}${appliedPromoCode ? ` (${appliedPromoCode} applied)` : ""}`;
  if (elMethod) elMethod.textContent = paymentMethodLabel;
  if (elStatus) elStatus.textContent = "PAID & VERIFIED ✓";
  if (elTx) elTx.textContent = txId;

  const callback = pendingCheckout.onSuccess;
  closeCheckoutModal();

  const ticketModal = document.getElementById("ticket-modal");
  if (ticketModal) {
    ticketModal.classList.remove("hidden");
    document.body.style.overflow = "hidden";
  }

  if (typeof callback === "function") {
    callback({ refCode, txId, finalAmount, paymentMethodLabel });
  } else {
    showToast(`✓ Payment successful! Booking pass ${refCode} ready.`);
  }

  pendingCheckout = null;
}

// Easter Egg in Fun Zone Header
function foundEasterEgg() {
  const eggBtn = document.getElementById("easter-egg-summit");
  if (eggBtn) eggBtn.classList.toggle("easter-egg-found");
  showToast("🏔️ You found the hidden mountain summit! 100% Cashback challenge awaits in The Hike!");
}

window.addEventListener("DOMContentLoaded", () => {
  initAuth();
  initReviews();
});
