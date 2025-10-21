


<template>
  <div class="container my-5">
    <div class="d-flex justify-content-between align-items-center">
      <h4 class="fw-bold mb-4">Other Products You May Like</h4>
      <p class="view_more">
        <a href="#">View More <img src="/assets/images/arrow-right.png" /></a>
      </p>
    </div>

    <div class="product-row d-flex gap-3 ">
      <div
        v-for="product in products"
        :key="product.id"
        class="product-card shadow-sm rounded-4 p-0 bg-white position-relative"
      >
        <!-- Wishlist Icon -->
        <button
          class="wishlist-btn border-0 bg-white position-absolute top-0 end-0 m-2 rounded-circle shadow-sm"
        >
          <img width="23px" src="/assets/images/heart-icon.png" />
        </button>

        <!-- Product Image -->
        <img
          :src="product.img"
          alt="Product Image"
          class="card-img-top rounded-top-4"
        />

        <!-- Card Body -->
        <div class="card-body">
          <h6 class="product-title mb-1">{{ product.title }}</h6>

          <div
            class="d-flex justify-content-between align-items-center small mb-1 card_meta"
          >
            <span class="text-muted fw-semibold"
              >MOQ: <span class="text-muted small">/ {{ product.moq }}</span></span
            >
            <span class="text-success fw-semibold">{{ product.sold }} Sold</span>
          </div>

          <div class="price mb-2 text-center">
            <span class="text-muted small">≈</span>
            <span class="fw-bold fs-5 text-dark">{{ product.price }}</span>
            <span class="text-muted small">/ {{ product.unit }}</span>
          </div>

          <div
            class="d-flex justify-content-between align-items-center small text-muted card_locaton"
          >
            <span class="loc_title"
              ><img
                src="/assets/images/location.png"
                class="location"
              />{{ product.location }}</span
            >
            <span class="fw-semibold text-dark loc_duration">{{
              product.duration
            }}</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const products = [
  {
    id: 1,
    title: "Wholesale 26 Inch Big Tyre Bike with Thick Wheels Fat...",
    img: "/images/fram_5.png",
    moq: 10,
    sold: 42,
    price: "Ð 156.00",
    unit: "pc",
    location: "Dubai",
    duration: "4 yrs"
  },
  {
    id: 2,
    title: "Premium Mountain Bike 29 Inch Alloy Frame Sports Model",
    img: "/images/fram_1.png",
    moq: 5,
    sold: 35,
    price: "Ð 180.00",
    unit: "pc",
    location: "Sharjah",
    duration: "3 yrs"
  },
  {
    id: 3,
    title: "26 Inch Folding Bike High Carbon Steel Dual Disc Brakes",
    img: "/images/fram_2.png",
    moq: 8,
    sold: 28,
    price: "Ð 210.00",
    unit: "pc",
    location: "Abu Dhabi",
    duration: "2 yrs"
  },
  {
    id: 4,
    title: "New 20 Inch BMX Bike with Fat Tires and Stylish Frame",
    img: "/images/fram_4.png",
    moq: 12,
    sold: 57,
    price: "Ð 190.00",
    unit: "pc",
    location: "Dubai",
    duration: "4 yrs"
  },
  {
    id: 5,
    title: "Hybrid Road Bike Aluminum Frame Smooth Ride",
    img: "/images/fram_3.png",
    moq: 6,
    sold: 21,
    price: "Ð 165.00",
    unit: "pc",
    location: "Ajman",
    duration: "2 yrs"
  }
];
</script>

<style scoped>
.product-card {
  width: 240px;
  cursor: pointer;
  transition: transform 0.2s ease, box-shadow 0.3s ease;
  overflow: hidden;
}
.card-body{
   padding: 12px;
}
.card_meta{
    font-size: 12px;
    padding-top: 6px;
    padding-bottom: 7px;
    border-bottom: 1px solid #76737347;
}
.product-card:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.12);
}

.card-img-top {
  height: 200px;
  width: 100%;
  object-fit: cover;
}

.card_locaton{
    border-top: 1px solid #76737347;
    padding-top: 5px;
}
.view_more a{
    text-decoration: none;
    color:#B24814;
    font-weight: 500;

}
.card_locaton .loc_title{
    font-size: 12px;
}
.product-title {
  font-weight: 600;
  color: #1c1c1c;
   font-size: 12px;
    line-height: 1.3em;
}

.wishlist-btn {
  width: 34px;
  height: 34px;
  color: #444;
  transition: background 0.3s, color 0.3s;
}
.location{

width: 12px;
padding-right:4px;
}

.wishlist-btn:hover {
  background: #f5f5f5;
  color: #e74c3c;
}
</style>
