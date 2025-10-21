<template>

    <div class="container my-5">

    <div class="col-md-7">

    
  <div class="key-attributes my-4">
    <h5 class="fw-bold mb-3">Key Attributes</h5>

    <div class="table-responsive">
      <table class="table custom-table align-middle mb-0">
        <tbody>
          <tr v-for="(row, index) in attributes" :key="index">
            <th class="fw-semibold text-dark">{{ row.label }}</th>
            <td v-for="(value, i) in row.values" :key="i" v-html="value"></td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
  </div>
   </div>
</template>

<script setup>
const attributes = [
  {
    label: "Material Quality",
    values: [
      "High tensile strength",
      "<strong>Corrosion resistance</strong>",
      "Durable finish",
    ],
  },
  {
    label: "Thickness Range",
    values: [
      "0.5mm to 5mm",
      "<strong>Cust. thickness options</strong>",
      "Stand. sizes available",
    ],
  },
  {
    label: "Width Options",
    values: [
      "Up to 2000mm",
      "<strong>Cust. widths upon request</strong>",
      "Stand. widths available",
    ],
  },
  {
    label: "Coating Options",
    values: [
      "Polyester coating",
      "<strong>PVC coating</strong>",
      "Galvanized finish",
    ],
  },
  {
    label: "Packaging",
    values: [
      "Rolls secured with straps",
      "<strong>Cust. packaging solutions</strong>",
      "Eco-friendly materials",
    ],
  },
  {
    label: "Usage",
    values: [
      "Construction applications",
      "<strong>Automotive industry</strong>",
      "Manuf. components",
    ],
  },
  {
    label: "Lead Time",
    values: [
      "Stand. production 2 weeks",
      "<strong>Rush orders available</strong>",
      "Bulk order discounts",
    ],
  },
];
</script>

<style scoped>
.key-attributes {
  font-family: "Montserrat", sans-serif;
}

.custom-table {
  width: 100%;
  border-collapse: separate;
  border-spacing: 0;
  border: 1px solid #dee2e6;
  border-radius: 12px;
  overflow: hidden;
      font-size: 10px;
}

.custom-table th {
  background-color: #f8f9fa;
  font-weight: 600;
  width: 25%;
  padding: 12px 16px;
  border-right: 1px solid #dee2e6;
}

.custom-table td {
  padding: 12px 16px;
  border-left: 1px solid #dee2e6;
  border-top: 1px solid #dee2e6;
}

.custom-table tr:first-child th,
.custom-table tr:first-child td {
  border-top: none;
}

.custom-table tr:last-child td,
.custom-table tr:last-child th {
  border-bottom: none;
}

.custom-table td strong {
  color: #0a2a3a;
}
</style>
