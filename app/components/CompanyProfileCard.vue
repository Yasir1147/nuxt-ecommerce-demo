<template>

    <div class="container">
    <div class="company-card col-md-7   d-flex align-items-center justify-content-between rounded-pill p-3 px-4 shadow-sm bg-white">
    <!-- Left: Logo + Info -->
    <div class="d-flex align-items-center gap-3">
      <img src="/assets/images/profile_icon.png" alt="Company Logo" class="company-logo rounded-circle" />

      <div>
        <h6 class="mb-1 fw-bold text-dark company-name">Metal Works Factory</h6>
        <div class="small text-muted d-flex flex-wrap align-items-center gap-2 com_profile_desc">
          <span class="fw-semibold text-dark">4 years</span>
          <span class="separator">|</span>
          <span>#3 best seller in <span class="fw-semibold text-dark">“Metal Works”</span></span>
          <span class="separator">|</span>
          <span><i class="bi bi-shield-check me-1 text-success"></i> <strong>ISO Certified</strong></span>
        </div>
      </div>
    </div>

    <!-- Right: Profile Button -->
    <button class="btn btn-outline-dark rounded-pill px-4 fw-semibold d-flex align-items-center gap-2">
      See Profile
      <i class="bi bi-chevron-right small"></i>
    </button>
    </div>
    
   
  </div>
  
<hr class="hr"></hr>
  
</template>

<script setup>
// No logic needed here — purely presentational component
</script>

<style scoped>
.company-card {
  border: 1px solid #dee2e6;
  transition: box-shadow 0.2s ease, transform 0.2s ease;
}

.company-card:hover {
  box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
  transform: translateY(-2px);
}

.company-logo {
  width: 55px;
  height: 55px;
  object-fit: contain;
}
.hr{
    color: grey;
}

.company-name {
  color: #0a2a3a;
}
.com_profile_desc{
    font-size: 12px;
}

.separator {
  color: #999;
  font-size: 12px;
}
</style>
