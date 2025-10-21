<template>
  <footer class="bg-white  border-top footer">
    <div class="container">
      <div class="row gy-4">
        <!-- Left Section -->
        <div class="col-lg-5 col-md-12">
          <div class="d-flex ms-start mb-3 align-items-center">
            <img src="/assets/images/logo.png" alt="Made in UAE" class="me-3" style="height: 34px;" />
            <div class="d-flex align-items-center">  
              
              <div class="footer_divider"></div>
              <img src="/assets/images/ministry.png" alt="Ministry" class="me-2" style="height: 45px;" />
            </div>
          </div>

          <p class="text-muted small mb-4" style="max-width: 400px;">
            Made in UAE connects industries, manufacturers, and suppliers across the United Arab Emirates.
            Explore trusted businesses and discover new opportunities.
          </p>

          <div class="bg-white rounded-pill shadow-sm px-4 py-2 d-inline-block">
            <p class="text-secondary mb-1 small fw-semibold">Partnered With</p>
            <div class="d-flex align-items-center gap-3">
              <img src="/assets/images/eic.png" alt="Emarati Industries Cooperative" style="height: 38px;" />
              <img src="/assets/images/group.png" alt="TAGMOA" style="height: 32px;" />
            </div>
          </div>
        </div>

        <!-- Right Section -->
        <div class="col-lg-7 col-md-12 footer_right" >
          <div class="row gy-4">
            <div class="col-6 col-md-3">
              <h6 class="fw-bold text-dark mb-3">Find Factories In</h6>
              <ul class="list-unstyled small text-muted">
                <li><a href="/factories/abu-dhabi" class="footer-link">Abu Dhabi</a></li>
                <li><a href="/factories/dubai" class="footer-link">Dubai</a></li>
                <li><a href="/factories/sharjah" class="footer-link">Sharjah</a></li>
                <li><a href="/factories/ajman" class="footer-link">Ajman</a></li>
                <li><a href="/factories/umm-al-quwain" class="footer-link">Umm Al Quwain</a></li>
                <li><a href="/factories/ras-al-khaimah" class="footer-link">Ras Al Khaimah</a></li>
                <li><a href="/factories/fujairah" class="footer-link">Fujairah</a></li>
              </ul>
            </div>

            <div class="col-6 col-md-3">
              <h6 class="fw-bold text-dark mb-3">Get to know us</h6>
             <ul class="list-unstyled small text-muted">
              <li><a href="/about-us" class="footer-link">About Us</a></li>
              <li><a href="/contact-us" class="footer-link">Contact Us</a></li>
              <li><a href="/locate-us" class="footer-link">Locate Us</a></li>
              <li><a href="/blogs" class="footer-link">Blogs</a></li>
            </ul>

            </div>

            <div class="col-6 col-md-3">
              <h6 class="fw-bold text-dark mb-3">Help & Support</h6>
             <ul class="list-unstyled small text-muted">
              <li><a href="/help-centre" class="footer-link">Help Centre</a></li>
              <li><a href="/live-chat" class="footer-link">Live Chat</a></li>
              <li><a href="/order-status" class="footer-link">Check Order Status</a></li>
            </ul>

            </div>

            <div class="col-6 col-md-3">
              <h6 class="fw-bold text-dark mb-3">Terms & Conditions</h6>
             <ul class="list-unstyled small text-muted">
              <li><a href="/privacy-policy" class="footer-link">Privacy Policy</a></li>
              <li><a href="/terms-of-use" class="footer-link">Terms of Use</a></li>
              <li><a href="/returns-refund" class="footer-link">Returns & Refund</a></li>
            </ul>

            </div>
          </div>
        </div>
      </div>

<hr class="mt-5 mb-3" />

<div class="container pb-3">
  <div class="row align-items-center">
    <!-- Social Media -->
    <div class="col-md-12 text-center mb-3 mb-md-0 " align-items-center>
      <span class="fw-bold text-dark me-2">Find Us On:</span>
      <a href="https://instagram.com" target="_blank" class="social-icon"><img width="25x" src="/assets/images/insta.png"></img></a>
      <a href="https://tiktok.com" target="_blank" class="social-icon"><img width="25x" src="/assets/images/tiktok.png"></img></a>
      <a href="https://x.com" target="_blank" class="social-icon"><img width="25x" src="/assets/images/twitter.png"></img></a>
      <a href="https://facebook.com" target="_blank" class="social-icon"><img width="25x" src="/assets/images/facebook.png"></img></a>
      <a href="https://linkedin.com" target="_blank" class="social-icon"><img width="25x" src="/assets/images/linked_in.png"></img></a>
    </div>

    <div class="footer_line" style="line-height: 1px;"></div>
    <!-- Copyright -->
    <div class="col-md-12 text-center d-flex  justify-content-between py-4">
      <p class="mb-0 small text-muted">
       <span class="fw-bold text-dark"> © 2025 Technologies LLC.</span> All Rights Reserved.
        </p>
<p class="mb-0 small text-muted">
        <span class="text-muted">
          Developed by <span class="fw-bold text-dark">Technologies LLC.</span>


        </span>
      </p>
    </div>
  </div>
</div>






    </div>



  </footer>
</template>
<script setup>

</script>


<style scoped>

.footer {

  color: #1c1c1c;
  font-family: 'Montserrat', sans-serif;
  padding-top: 62px;
}

.footer-container {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 40px;
}

/* Left Section */
.footer-left {
  flex: 1 1 40%;
  min-width: 350px;
}
.footer_right ul li a{
  color :black;
  text-decoration: unset;
  line-height: 2rem;

  
}
.footer_right h6{
  font-size: 14px;
}
.logo-section {
  display: flex;
  align-items: center;
  gap: 20px;
}

.logo {
  height: 60px;
}

.ministry {
  display: flex;
  align-items: center;
  gap: 10px;
}

.ministry-logo {
  height: 45px;
}

.ministry p {
  font-size: 13px;
  line-height: 1.2;
  font-weight: 600;
}

.ministry p span {
  color: #0d5c50;
}
.footer_divider{
      width: 1px;
    height: 35px;
    background-color: #ccc;
}

.description {
  margin-top: 20px;
  font-size: 14px;
  color: #555;
  max-width: 420px;
  line-height: 1.6;
}

/* Partner Section */
.partners {
  margin-top: 30px;
  background: #fff;
  border-radius: 50px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.1);
  padding: 10px 20px;
  display: inline-block;
}

.partner-tag {
  display: block;
  font-size: 12px;
  font-weight: 500;
  color: #888;
  margin-bottom: 10px;
}

.partner-logos {
  display: flex;
  align-items: center;
  gap: 25px;
}

.partner-logos img {
  height: 40px;
  object-fit: contain;
}

/* Right Section */
.footer-links {
  display: flex;
  flex: 1 1 60%;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 40px;
}

.footer-col h3 {
  font-weight: 700;
  font-size: 16px;
  margin-bottom: 15px;
  color: #0d3d3d;
}

.footer-col ul {
  list-style: none;
  padding: 0;
  margin: 0;
}

.footer-col li {
  margin-bottom: 8px;
  color: #444;
  font-size: 14px;
  cursor: pointer;
  transition: color 0.2s ease;
}

.footer-col li:hover {
  color: #007BFF;
}
.social-icon {
  font-size: 18px;
  color: #b76e42; /* light brownish tone to match your design */
  margin-right: 10px;
  transition: color 0.3s ease, transform 0.3s ease;
}
.footer_line{
  line-height: 1px;
    width: 100%;
    height: .5px;
    background: #c7c8c9;
    margin-top: 20px;
}

.social-icon:hover {
  color: #007bff;
  transform: translateY(-2px);
}
/* Responsive */
@media (max-width: 992px) {
  .footer {
    padding: 40px 30px;
  }

  .footer-container {
    flex-direction: column;
    align-items: flex-start;
  }

  .footer-links {
    flex-direction: column;
    gap: 30px;
  }
}

</style>