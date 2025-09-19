<template>
  <nav v-if="totalPages > 1" class="d-flex justify-content-center">
    <ul class="pagination pagination-smeshariki">
      <li class="page-item" :class="{ disabled: currentPage === 1 }">
        <button class="page-link btn-smesharik btn-krosh" @click="changePage(currentPage - 1)">
          <i class="fas fa-arrow-left"></i> Назад
        </button>
      </li>
      
      <li v-for="page in pages" :key="page" class="page-item" :class="{ active: page === currentPage }">
        <button class="page-link" @click="changePage(page)">
          {{ page }}
        </button>
      </li>
      
      <li class="page-item" :class="{ disabled: currentPage === totalPages }">
        <button class="page-link btn-smesharik btn-nyusha" @click="changePage(currentPage + 1)">
          Вперед <i class="fas fa-arrow-right"></i>
        </button>
      </li>
    </ul>
  </nav>
</template>

<script>
export default {
  name: 'Pagination',
  props: {
    currentPage: {
      type: Number,
      required: true
    },
    totalPages: {
      type: Number,
      required: true
    },
    maxVisible: {
      type: Number,
      default: 5
    }
  },
  emits: ['page-change'],
  computed: {
    pages() {
      const range = [];
      const half = Math.floor(this.maxVisible / 2);
      let start = Math.max(1, this.currentPage - half);
      let end = Math.min(this.totalPages, start + this.maxVisible - 1);
      
      if (end - start + 1 < this.maxVisible) {
        start = Math.max(1, end - this.maxVisible + 1);
      }
      
      for (let i = start; i <= end; i++) {
        range.push(i);
      }
      
      return range;
    }
  },
  methods: {
    changePage(page) {
      if (page >= 1 && page <= this.totalPages && page !== this.currentPage) {
        this.$emit('page-change', page);
      }
    }
  }
}
</script>

<style scoped>
.pagination {
  margin: 20px 0;
}
</style>
