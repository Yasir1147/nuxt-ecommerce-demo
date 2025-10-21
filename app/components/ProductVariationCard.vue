<template>

      <div class="container my-5">
    <div class="row">
          <div class="col-md-7">
            <ProductImageSlider />
          </div>
      <div class="col-md-5">
         <div class="product-card p-4 rounded-4 shadow-sm bg-white">
    <!-- Title -->
    <div class="d-flex justify-content-between align-items-start mb-2">
      <h5 class="fw-bold text-dark flex-grow-1">
        Premium Cold Rolled Metal Sheet Coil with Dull Polish - Unmatched Quality
        at Competitive Pricing
      </h5>
      <div class="d-flex gap-2">
        
      </div>
    </div>

    <hr />

    <!-- MOQ -->
    <p class="mb-2">
      <strong>MOQ:</strong> <span class="text-muted">5 sheets</span>
    </p>

    <!-- Price Range -->
    <div class="price-box d-flex justify-content-between border rounded-4 p-3 mb-4 text-center">
      <div class="flex-fill">
        <p class="mb-1 small text-muted">5-99 pcs</p>
        <h6 class="fw-semibold">≈ Ð 50.48</h6>
      </div>
      <div class="flex-fill border-start border-end">
        <p class="mb-1 small text-muted">100-499 pcs</p>
        <h6 class="fw-semibold">≈ Ð 49.74</h6>
      </div>
      <div class="flex-fill">
        <p class="mb-1 small text-muted">500-9999 pcs</p>
        <h6 class="fw-semibold ">≈ Ð 50.48</h6>
      </div>
    </div>

    <!-- Variations -->
    <div class="mb-3">
      <h6 class="fw-bold mb-2">Variations</h6>

      <!-- Color -->
      <div class="mb-3">
        <label class="fw-semibold d-block mb-2">Color</label>
        <div class="d-flex gap-2 flex-wrap">
          <div
            v-for="(color, i) in colors"
            :key="i"
            :class="['variant-box', { active: selectedColor === color.name }]"
            @click="selectedColor = color.name"
          >
            <img :src="color.image" alt="" />
            <p class="mb-0 mt-1 small">{{ color.name }}</p>
          </div>
        </div>
      </div>

      <!-- Thickness -->
      <div class="mb-3">
        <label class="fw-semibold d-block mb-2">Thickness</label>
        <div class="d-flex gap-2 flex-wrap">
          <div
            v-for="(t, i) in thickness"
            :key="i"
            :class="['text-center px-3 py-2 border rounded-3 small variant-option', { active: selectedThickness === t }]"
            @click="selectedThickness = t"
          >
            {{ t }}
          </div>
        </div>
      </div>

      <!-- Size -->
      <div class="mb-3">
        <label class="fw-semibold d-block mb-2">Size</label>
        <div class="d-flex gap-2 flex-wrap">
          <div
            v-for="(s, i) in sizes"
            :key="i"
            :class="['text-center px-3 py-2 border rounded-3 small variant-option', { active: selectedSize === s }]"
            @click="selectedSize = s"
          >
            {{ s }}
          </div>
        </div>
      </div>
    </div>

    <hr />

    <!-- Note -->
    <p class="small text-muted mb-4">
      * Please contact the supplier for the final Shipping costs.
    </p>

    <!-- Buttons -->
    <div class="d-flex gap-1 flex-wrap cart_cta">
      <button class="btn chat-btn btn-light border rounded-pill px-3 py-2 d-flex align-items-center gap-2">
        <img width="20px" src="/assets/images/chat-icon.png"></img> Chat Now
      </button>
      <button class="btn btn-outline-dark rounded-pill px-3 py-2 d-flex align-items-center gap-2">
        Add to Cart
      </button>
      <button class="btn btn-warning text-white rounded-pill px-3 py-2 fw-semibold d-flex align-items-center gap-2">
        Request for Quotation
      </button>
    </div>
  </div>

 </div>
    </div>
  </div>
</template>

<script setup>
import { ref } from "vue";
import ProductImageSlider from '~/components/ProductImageSlider.vue'

const colors = [
  { name: "Copper", image: "/_nuxt/@fs/assets/images/copper.png" },
  { name: "Steel", image: "_nuxt/@fs/assets/images/steel.png" },
  { name: "Iron", image: "_nuxt/@fs/assets/images/iron.png" },
];

const thickness = ["3 mm", "5 mm", "8 mm", "10 mm"];
const sizes = ["1000 M", "2000 M", "5000 M"];

const selectedColor = ref("Copper");
const selectedThickness = ref("3 mm");
const selectedSize = ref("1000 M");
</script>

<style scoped>
.product-card {
  font-family: "Montserrat", sans-serif;
  border: 1px solid #e6e6e6;
}

.price-box{
    background: #f6f6f6;
}

.price-box h6 {
  color: #c55322;
}

.variant-box {
  border: 1px solid #dee2e6;
  border-radius: 12px;
  text-align: center;
  padding: 8px;
  width: 90px;
  cursor: pointer;
  transition: all 0.2s ease;
  display: flex;
  justify-content: flex-start;
  align-items: center;
      flex: 1;
}
.variant-box p{
        padding-left: 10px;
}
.cart_cta button{
    font-size: 12px;
}
.variant-box img {
  width: 60px;
  height: 40px;
  object-fit: cover;
  border-radius: 8px;
}

.variant-box.active {
  border-color: #ff7b00;
  box-shadow: 0 0 5px rgba(255, 123, 0, 0.4);
}

.variant-option {
  cursor: pointer;
  transition: all 0.2s ease;
}
.chat-btn{
    background-color: #FFF5EF;
}
.variant-option.active {
  background-color: #ffede0;
  border-color: #ff7b00;
  color: #c55322;
  font-weight: 600;
}

.btn-warning {
  background-color: #c55322;
  border: none;
}
</style>
