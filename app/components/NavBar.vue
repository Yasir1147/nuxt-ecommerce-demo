<template>
  <div id="nav_bar_container" class="position-relative">
    <!-- ✅ Background Blur Overlay -->
    <div v-if="showDropdown" class="blur-overlay"></div>

    <nav class="navbar">
      <ul class="nav-list">
        <li
          class="dropdown"
          @mouseenter="handleEnter"
          @mouseleave="handleLeave"
        >
          <a href="#">
            <img width="20px" src="/assets/images/arcticons_apps.png" /> All Categories
          </a>

          <!-- ✅ Dropdown Menu -->
          <div v-if="showDropdown" class="dropdown-menu">
            <div class="dropdown-left">
              <ul>
                <li
                  v-for="cat in categories"
                  :key="cat.name"
                  :class="{ active: activeCategory === cat.name }"
                  @mouseenter="activeCategory = cat.name"
                >
                  <i :class="cat.icon"></i> {{ cat.name }}
                </li>
              </ul>
            </div>

            <div class="dropdown-content">
              <h4>{{ activeCategory }}</h4>
              <ul>
                <li v-for="item in getItems" :key="item">{{ item }}</li>
              </ul>
            </div>

            <div class="dropdown-image" v-if="getImage">
              <!-- <img :src="" alt="category image" /> -->
               <img src="/assets/images/cate_img.png" alt="category image" />
            </div>
          </div>
        </li>

        <li><a href="#">Featured selections</a></li>
        <li><a href="#">Popular Sellers</a></li>
        <li><a href="#">Popular Products</a></li>
      </ul>

      <div class="right-section">
        <button class="icon-btn">
          <img width="23px" src="/assets/images/user-icon.png" />
        </button>
        <a href="#" class="seller-link">Become a Seller</a>
      </div>
    </nav>
  </div>
</template>



<script setup>
import { ref, computed } from 'vue'

let timeoutId
const showDropdown = ref(false)
const activeCategory = ref('Home & Garden')

function handleEnter() {
  clearTimeout(timeoutId)
  showDropdown.value = true
}

function handleLeave() {
  timeoutId = setTimeout(() => (showDropdown.value = false), 200)
}

const categories = [
  {
    name: 'Home & Garden',
    icon: 'bi bi-house',
    image: '/assets/images/cate_img.png',
    items: [
      'Hangers', 'Plastic Hangers', 'Velvet Hangers', 'Cloth Hangers',
      'Charger Plate', 'Awnings', 'Wall Hangers', 'Gazebos', 'Coat Hook',
      'Clothes Hangers', 'Laundry Hanger', 'Novelty Hooks', 'Pet Helmet',
      'Planters', 'Planter Pots', 'Wooden Fence', 'Iron Star Fence',
      'Grass Cutters', 'Water Sprinkler for Garden'
    ]
  },
  {
    name: 'Metals & Alloys',
    icon: 'bi bi-gear',
    image: '/assets/images/cate_img.png',
    items: [
      'Steel Rods', 'Iron Sheets', 'Copper Pipes', 'Aluminium Bars',
      'Brass Components', 'Metal Wire Mesh', 'Metal Sheets',
      'Industrial Steel Coils', 'Aluminium Profiles', 'Welding Rods'
    ]
  },
  {
    name: 'Lights & Lighting',
    icon: 'bi bi-lightbulb',
    image: '/assets/images/cate_img.png',
    items: [
      'Ceiling Lights', 'LED Panels', 'Lamp Shades', 'Track Lights',
      'Outdoor Lighting', 'Wall Lamps', 'Pendant Lamps', 'Spot Lights'
    ]
  },
  {
    name: 'Apparels & Accessories',
    icon: 'bi bi-person-lines-fill',
    image: '/assets/images/cate_img.png',
    items: [
      'Men’s T-Shirts', 'Women Dresses', 'Jeans', 'Caps', 'Belts',
      'Shoes', 'Bags', 'Sunglasses', 'Jackets', 'Scarves'
    ]
  },
  {
    name: 'Sports & Entertainment',
    icon: 'bi bi-bicycle',
    image: '/assets/images/cate_img.png',
    items: [
      'Gym Equipment', 'Cricket Kits', 'Football Gear',
      'Sportswear', 'Yoga Mats', 'Dumbbells', 'Tennis Rackets',
      'Skateboards', 'Camping Gear'
    ]
  },
  {
    name: 'Industrial Machinery',
    icon: 'bi bi-tools',
    image: '/assets/images/cate_img.png',
    items: [
      'Lathe Machines', 'Cutting Tools', 'Milling Machines',
      'CNC Machines', 'Drilling Equipment', 'Compressors',
      'Hydraulic Tools', 'Generators'
    ]
  },
  {
    name: 'Personal Care',
    icon: 'bi bi-heart-pulse',
    image: '/assets/images/cate_img.png',
    items: [
      'Hair Dryers', 'Trimmers', 'Perfumes', 'Skin Care',
      'Massage Equipment', 'Hair Straighteners', 'Electric Toothbrush'
    ]
  },
  {
    name: 'Disposables',
    icon: 'bi bi-recycle',
    image: '/assets/images/cate_img.png',
    items: [
      'Disposable Cups', 'Plates', 'Cutlery', 'Napkins',
      'Plastic Bags', 'Paper Straws', 'Biodegradable Items'
    ]
  }
]


const getItems = computed(() => {
  const cat = categories.find(c => c.name === activeCategory.value)
  return cat ? cat.items : []
})

const getImage = computed(() => {
  const cat = categories.find(c => c.name === activeCategory.value)
  return cat ? cat.image : ''
})
</script>

<style scoped>


/* ✅ Background blur layer (only behind everything) */
.blur-overlay {
 position: fixed;
  inset: 0;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(8px);
  z-index: 900;
  pointer-events: none; /* ensures clicks pass through */



}
#nav_bar_container{
  width: 85% !important;
    margin: 0 auto;

   position: relative; /* ✅ new */
  z-index: 1000;
 
}
.navbar {

  background: #fff;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 20px;
  border-radius: 12px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  z-index: 9999;

  
  /* display: flex;
  justify-content: space-between;
  align-items: center;
  background: #fff;
  padding: 10px 20px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  border-radius: 12px;
  position: relative;
  font-family: 'Montserrat', sans-serif; */
}

.nav-list {
  display: flex;
  gap: 20px;
  list-style: none;
  margin: 0;
  padding: 0;
}

.nav-list a {
  text-decoration: none;
  color: #333;
  font-weight: 500;
  transition: color 0.2s ease;
}

.nav-list a:hover {
  color: #007bff;
}

.dropdown {
  position: relative;
}

.dropdown-menu {
   position: absolute;
  top: 180%;
  left: 0;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  width: 1000px;
  display: flex;
  padding: 20px;
  z-index: 2000; /* ⬆ increased so it's above everything */
}

.dropdown-left {
  width: 25%;
  border-right: 1px solid #eee;
}

.dropdown-left ul {
  list-style: none;
  margin: 0;
  padding: 0;
}

.dropdown-left li {
  padding: 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 15px;
  color: #444;
  display: flex;
  align-items: center;
  gap: 8px;
}

.dropdown-left li.active,
.dropdown-left li:hover {
  background: #f1f3f4;
  color: #007bff;
}

.dropdown-content {
  width: 65%;
  padding: 0 20px;
}

.dropdown-content h4 {
  font-size: 17px;
  font-weight: 700;
  color: #043b35;
  margin-bottom: 10px;
}

.dropdown-content ul {
  display: flex;
  flex-wrap: wrap;
  gap: 10px 25px;
  padding: 0;
  list-style: none;
}

.dropdown-content li {
  font-size: 14px;
  color: #333;
  cursor: pointer;
}

.dropdown-content li:hover {
  color: #007bff;
}

.dropdown-image {
  width: 20%;
  text-align: center;
}

.dropdown-image img {
  width: 100%;
  border-radius: 10px;
  object-fit: cover;
}

.right-section {
  display: flex;
  align-items: center;
  gap: 10px;
}

.icon-btn {
  background: none;
  border: none;
  cursor: pointer;
}

.seller-link {
  text-decoration: none;
  color: #444;
  font-weight: 600;
  display: flex;
  align-items: center;
}

</style>
