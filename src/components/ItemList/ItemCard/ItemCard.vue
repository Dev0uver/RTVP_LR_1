<template>
  <div class="card">
    <img :src="item.imageUrl" :alt="item.name" class="card-img" />
    <h2 class="card-title">{{ item.name }}</h2>
    <p class="card-category"><strong>Категория:</strong> {{ item.category }}</p>
    <p class="card-price"><strong>Цена:</strong> {{ item.price }} ₽</p>
    <p class="card-quantity">
      <strong>Количество:</strong> {{ item.quantity }} шт
    </p>
    <p class="card-sku"><strong>Артикул:</strong> {{ item.sku }}</p>
    <p class="card-available">
      <strong>Наличие:</strong>
      <span v-if="item.available">
        {{ item.quantity > 10 ? "✅ В наличии" : "⚠️ Заканчивается" }}
      </span>
      <span v-else>❌ Закончился</span>
    </p>
    <p class="card-date"><strong>Добавлено:</strong> {{ item.createdAt }}</p>
    <p class="card-email">
      <strong>Email поставщика:</strong> {{ item.email }}
    </p>
    <p class="card-description">{{ item.description }}</p>

    <div class="card-buttons">
      <button class="btn-edit" @click="$emit('edit', item)">✏️ Изменить</button>
      <button class="btn-delete" @click="showConfirm = true">🗑 Удалить</button>
    </div>

    <div v-if="showConfirm" class="modal-overlay">
      <div class="modal">
        <p>Удалить «{{ item.name }}»?</p>
        <div class="modal-buttons">
          <button class="btn-confirm" @click="confirmDelete">Да</button>
          <button class="btn-cancel" @click="showConfirm = false">
            Отмена
          </button>
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref, PropType } from "vue";
import { Item } from "../../../models/Item";

export default defineComponent({
  name: "ItemCard",
  props: {
    item: { type: Object as PropType<Item>, required: true },
  },
  emits: ["edit", "delete"],
  setup(props, { emit }) {
    const showConfirm = ref(false);
    const confirmDelete = () => {
      emit("delete", props.item);
      showConfirm.value = false;
    };
    return { showConfirm, confirmDelete };
  },
});
</script>

<style scoped>
.card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
  padding: 1.2rem;
  text-align: left;
  display: flex;
  flex: 0 1 300px;
  flex-direction: column;
}

.card-img {
  max-width: 100%;
  width: 100%;
  max-width: 300px;
  height: auto;
  object-fit: cover;
  border-radius: 5px;
  margin-bottom: 1rem;
}

.card-title {
  margin: 0.5rem 0;
  font-size: 1.3rem;
  color: #222;
}

.card-category,
.card-price,
.card-quantity,
.card-sku,
.card-available,
.card-date,
.card-email,
.card-description {
  margin: 0.2rem 0;
  font-size: 0.95rem;
  color: #444;
}

.card-description {
  margin-top: 0.6rem;
  color: #555;
  font-style: italic;
}

.card-buttons {
  display: flex;
  justify-content: space-between;
  margin-top: 12px;
}

.btn-edit,
.btn-delete {
  border: none;
  padding: 8px 14px;
  border-radius: 6px;
  cursor: pointer;
  font-weight: 500;
  transition: 0.2s ease;
}

.btn-edit {
  background-color: #007bff;
  color: white;
}

.btn-edit:hover {
  background-color: #0056b3;
}

.btn-delete {
  background-color: #dc3545;
  color: white;
}

.btn-delete:hover {
  background-color: #a71d2a;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.4);
  display: flex;
  align-items: center;
  justify-content: center;
}

.modal {
  background: white;
  padding: 24px;
  border-radius: 10px;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
  text-align: center;
}

.modal-buttons {
  display: flex;
  justify-content: center;
  gap: 16px;
  margin-top: 20px;
}

.btn-confirm {
  background-color: #dc3545;
  color: white;
  padding: 8px 14px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}

.btn-cancel {
  background-color: #6c757d;
  color: white;
  padding: 8px 14px;
  border-radius: 6px;
  border: none;
  cursor: pointer;
}
</style>
