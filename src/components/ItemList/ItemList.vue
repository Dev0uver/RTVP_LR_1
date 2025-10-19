<template>
  <div class="container">
    <p v-if="items.length === 0" class="empty-message">Список пуст 😔</p>
    <div v-else class="grid">
      <ItemCard
        v-for="item in items"
        :key="item.sku"
        :item="item"
        @delete="handleDelete"
        @edit="handleEdit"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, PropType } from "vue";
import ItemCard from "./ItemCard/ItemCard.vue";
import { Item } from "../../models/Item";

export default defineComponent({
  name: "ItemList",
  components: { ItemCard },
  props: {
    items: {
      type: Array as PropType<Item[]>,
      required: true,
    },
  },
  emits: ["delete", "edit"],
  setup(props, { emit }) {
    const handleEdit = (item: Item) => {
      emit("edit", item);
    };
    const handleDelete = (item: Item) => {
      emit("delete", item);
    };
    return { handleEdit, handleDelete };
  },
});
</script>

<style scoped>
.container {
  padding: 1rem;
}

.grid {
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  justify-content: center;
}

.empty-message {
  text-align: center;
  font-size: 1.5rem;
  font-weight: 500;
  color: #555;
  margin: 100px auto;
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 12px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  width: fit-content;
  max-width: 80%;
}
</style>
