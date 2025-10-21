<template>
  <div class="categories-wrapper" @mouseleave="hideMenu">
    <div
      class="nav-item dropdown"
      @mouseenter="showMenu"
      @mouseleave="hideMenu"
    >
      <a class="nav-link dropdown-toggle fw-semibold" href="#" role="button">
        All Categories
      </a>

      <div
        class="mega-menu shadow-lg p-4 bg-white rounded-3"
        v-show="isOpen"
      >
        <div class="row">
          <!-- Left Sidebar -->
          <div class="col-md-3 border-end pe-4">
            <ul class="list-unstyled">
              <li
                v-for="category in categories"
                :key="category.name"
                :class="{ active: activeCategory === category.name }"
                @mouseenter="setActive(category.name)"
                class="py-2 d-flex align-items-center gap-2 category-item"
              >
                <i :class="category.icon"></i>
                {{ category.name }}
              </li>
            </ul>
          </div>

          <!-- Submenu -->
          <div class="col-md-6 ps-4">
            <h5 class="fw-bold mb-3">{{ activeCategory }}</h5>
            <div class="row">
              <div
                v-for="item in getActiveItems"
                :key="item"
                class="col-6 mb-2"
              >
                <a href="#" class="submenu-link">{{ item }}</a>
              </div>
            </div>
          </div>

          <!-- Right Image -->
          <div class="col-md-3 text-center">
            <img
              v-if="activeImage"
              :src="activeImage"
              alt="Category Image"
              class="img-fluid rounded-3"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'

const isOpen = ref(false)
const activeCategory = ref('Home & Garden')

const categories = [
  {
    name: 'Home & Garden',
    icon: 'bi bi-house',
    image: '/categories/home-garden.jpg',
    items: [
      'Plastic Hangers', 'Velvet Hangers', 'Cloth Hangers', 'Gazebos', 'Planters',
      'Laundry Hanger', 'Pet Helmet', 'Wooden Fence', 'Awnings'
    ]
  },
  {
    name: 'Metals & Alloys',
    icon: 'bi bi-gear',
    image: '/categories/metals.jpg',
    items: ['Steel Bars', 'Copper Rods', 'Aluminium Sheets', 'Iron Pipes']
  },
  {
    name: 'Lights & Lighting',
    icon: 'bi bi-lightbulb',
    image: '/categories/lighting.jpg',
    items: ['LED Bulbs', 'Ceiling Lights', 'Table Lamps', 'Solar Lights']
  }
]

const showMenu = () => (isOpen.value = true)
const hideMenu = () => (isOpen.value = false)
const setActive = (category) => (activeCategory.value = category)

const getActiveItems = computed(() => {
  const cat = categories.find((c) => c.name === activeCategory.value)
  return cat ? cat.items : []
})

const activeImage = computed(() => {
  const cat = categories.find((c) => c.name === activeCategory.value)
  return cat ? cat.image : null
})
</script>

<style scoped>
.mega-menu {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  z-index: 1050;
}

.category-item {
  cursor: pointer;
  border-radius: 6px;
  transition: background 0.2s ease;
  font-weight: 500;
  color: #043b35;
}

.category-item:hover,
.category-item.active {
  background: #f5f7f6;
  color: #0d6efd;
}

.submenu-link {
  color: #333;
  text-decoration: none;
  font-size: 14px;
  transition: color 0.2s ease;
}

.submenu-link:hover {
  color: #0d6efd;
  text-decoration: underline;
}

img {
  max-height: 260px;
  object-fit: cover;
}
</style>