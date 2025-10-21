<template>
  <div class="product-gallery d-flex gap-3">
    <!-- Thumbnails -->
    <div class="thumbs d-flex flex-column align-items-center">
      <button class="btn btn-light btn-sm mb-2" @click="scrollUp"><i class="bi bi-chevron-up"></i></button>

      <div class="thumbs-container" ref="thumbContainer">
        <img
          v-for="(img, i) in images"
          :key="i"
          :src="img"
          :class="['thumb-img', { active: currentIndex === i }]"
          @click="currentIndex = i"
        />
      </div>

      <button class="btn btn-light btn-sm mt-2" @click="scrollDown"><img src=""></img></button>
    </div>

    <!-- Main Image -->
    <div class="main-image position-relative flex-grow-1">
      <img :src="images[currentIndex]" class="img-fluid rounded-4 w-100 main-img" />

      <!-- Nav Buttons -->
      <button
        class="btn btn-light rounded-circle position-absolute nav-btn left"
        @click="prevImage"
      >
       <img src="/assets/images/arrow-left.png"></img>
      </button>
      <button
        class="btn btn-light rounded-circle position-absolute nav-btn right"
        @click="nextImage"
      >
     <img src="/assets/images/arrow-right.png"></img>
      </button>
    </div>
    
  </div>

<div class="product-description my-4">
  <h6 class="fw-bold mb-2">Description</h6>
  <p>
    Introducing our Premium Cold Rolled Stainless Steel Coil with Dull Polish, 
    designed for those who demand the best in quality and performance. 
    This high-grade stainless steel coil is perfect for a variety of applications, 
    offering exceptional durability and resistance to corrosion.
  </p>
</div>

</template>

<script setup>
import { ref } from "vue";


const images = [
  "/images/1.png",
  "/images/barries.png",
  "/images/barries.png",
  "/images/barries.png",
  "/images/barries.png",
  "/images/barries.png",
];

const currentIndex = ref(0);
const thumbContainer = ref(null);

const nextImage = () => {
  currentIndex.value = (currentIndex.value + 1) % images.length;
};

const prevImage = () => {
  currentIndex.value =
    (currentIndex.value - 1 + images.length) % images.length;
};

const scrollUp = () => {
  thumbContainer.value.scrollTop -= 60;
};

const scrollDown = () => {
  thumbContainer.value.scrollTop += 60;
};
</script>

<style scoped>
.product-gallery {
  height: 550px;
}

.thumbs {
  width: 80px;
}

.thumbs-container {
  overflow-y: auto;
  height: 460px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  scrollbar-width: none; /* Firefox */
}

.thumbs-container::-webkit-scrollbar {
  display: none; /* Chrome, Safari */
}

.thumb-img {
  width: 65px;
  height: 65px;
  object-fit: cover;
  border-radius: 10px;
  border: 2px solid transparent;
  cursor: pointer;
  transition: all 0.2s ease;
}

.thumb-img.active {
  border-color: #ff7b00;
  box-shadow: 0 0 6px rgba(255, 123, 0, 0.5);
}

.main-image {
  position: relative;
}
.main-image button{

   padding: 6px 7px;
    display: flex;
    justify-content: center;
    align-items: center;
}
.main-image img{
    width: 16px;
}
.main-img {
  height: 550px;
  object-fit: cover;
  border-radius: 12px;
}

.nav-btn {
  top: 50%;
  transform: translateY(-50%);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.nav-btn.left {
  left: 30px;
}

.nav-btn.right {
      right: 35px;
}

.product-description {
  font-family: "Montserrat", sans-serif;
  color: #444;
  line-height: 1.6;
  max-width: 800px; /* Optional: to keep readable width */
}

.product-description h6 {
  color: #000;
  font-weight: 700;
  margin-bottom: 0.5rem;
}

.product-description p {
  font-size: 15px;
  color: #666;
  margin-bottom: 0;
}

</style>
