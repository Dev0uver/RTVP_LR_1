<template>
  <div class="container">
    <h2 class="form-title">
      {{ editItem ? "Редактировать предмет" : "Добавить новый предмет" }}
    </h2>
    <form @submit.prevent="submitForm" class="item-form">
      <label class="form-label">Название предмета</label>
      <input
        v-model="values.name"
        @blur="validateField('name')"
        class="form-input"
        placeholder="Минимум 3 символа"
      />
      <p v-if="errors.name" class="error">{{ errors.name }}</p>

      <label class="form-label">Описание</label>
      <textarea
        v-model="values.description"
        @blur="validateField('description')"
        class="form-textarea"
        placeholder="Минимум 10 символов"
      ></textarea>
      <p v-if="errors.description" class="error">{{ errors.description }}</p>

      <label class="form-label">Категория</label>
      <select
        v-model="values.category"
        @blur="validateField('category')"
        class="form-input"
      >
        <option value="">Выберите категорию</option>
        <option>Электроника</option>
        <option>Книги</option>
        <option>Одежда</option>
        <option>Товары для дома</option>
      </select>
      <p v-if="errors.category" class="error">{{ errors.category }}</p>

      <label class="form-label">Цена (₽)</label>
      <input
        type="number"
        v-model.number="values.price"
        @blur="validateField('price')"
        class="form-input"
        placeholder="От 1 до 1 000 000"
      />
      <p v-if="errors.price" class="error">{{ errors.price }}</p>

      <label class="form-label">Количество</label>
      <input
        type="number"
        v-model.number="values.quantity"
        @blur="validateField('quantity')"
        class="form-input"
        placeholder="0–9999"
      />
      <p v-if="errors.quantity" class="error">{{ errors.quantity }}</p>

      <label class="form-label">Ссылка на изображение</label>
      <input
        type="url"
        v-model="values.imageUrl"
        @blur="validateField('imageUrl')"
        class="form-input"
        placeholder="https://example.com/image.jpg"
      />
      <p v-if="errors.imageUrl" class="error">{{ errors.imageUrl }}</p>

      <label class="form-label">Email поставщика</label>
      <input
        type="email"
        v-model="values.email"
        @blur="validateField('email')"
        class="form-input"
        placeholder="example@domain.com"
      />
      <p v-if="errors.email" class="error">{{ errors.email }}</p>

      <label v-if="!editItem" class="form-label">Артикул (5–10 символов)</label>
      <input
        v-if="!editItem"
        v-model="values.sku"
        @blur="validateField('sku')"
        class="form-input"
        placeholder="Например: A123B"
      />
      <p v-if="errors.sku" class="error">{{ errors.sku }}</p>

      <button type="submit" class="btn">Сохранить</button>
    </form>
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive } from "vue";
import { useRouter, useRoute } from "vue-router";
import { Item } from "../../models/Item";

export default defineComponent({
  name: "UpdateItem",
  emits: ["save-item"],
  props: {
    onAddItem: {
      type: Function as unknown as () => (item: Item) => void,
      required: true,
    },
  },
  setup(_, { emit }) {
    const router = useRouter();
    const route = useRoute();

    const editItem: Item | null = route.query.editItem
      ? JSON.parse(route.query.editItem as string)
      : null;

    const values = reactive<Item>({
      name: editItem?.name || "",
      description: editItem?.description || "",
      category: editItem?.category || "",
      price: editItem?.price || 0,
      quantity: editItem?.quantity || 0,
      imageUrl: editItem?.imageUrl || "",
      email: editItem?.email || "",
      sku: editItem?.sku || "",
      createdAt: editItem?.createdAt || new Date().toISOString().slice(0, 10),
      available: editItem?.available ?? false,
    });

    const errors: { [K in keyof Item]?: string } = reactive({});

    const validators: { [K in keyof Item]?: (val: any) => string } = {
      name: (val: any) =>
        !val
          ? "Название обязательно"
          : val.length < 3
          ? "Минимум 3 символа"
          : val.length > 50
          ? "Максимум 50 символов"
          : "",
      description: (val: any) =>
        !val
          ? "Описание обязательно"
          : val.length < 10
          ? "Минимум 10 символов"
          : val.length > 300
          ? "Максимум 300 символов"
          : "",
      category: (val: any) => (!val ? "Выберите категорию" : ""),
      price: (val: any) =>
        !val
          ? "Укажите цену"
          : val < 1
          ? "Минимум 1₽"
          : val > 1000000
          ? "Не более 1 000 000₽"
          : "",
      quantity: (val: any) =>
        val === null || val === undefined || val === ""
          ? "Укажите количество"
          : val < 0
          ? "Не меньше 0"
          : val > 9999
          ? "Не больше 9999"
          : "",
      imageUrl: (val: any) =>
        !val
          ? "Введите URL изображения"
          : !/^https?:\/\/.+/.test(val)
          ? "Введите корректную ссылку"
          : "",
      email: (val: any) =>
        !val
          ? "Email обязателен"
          : !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(val)
          ? "Некорректный email"
          : "",
      sku: (val: any) =>
        !val
          ? "Артикул обязателен"
          : !/^[A-Za-z0-9]{5,10}$/.test(val)
          ? "Только буквы и цифры (5–10 символов)"
          : "",
    };

    function validateField<K extends keyof Item>(field: K) {
      const validator = validators[field];
      if (validator) {
        errors[field] = validator(values[field] as any);
      }
    }

    const submitForm = () => {
      Object.keys(validators).forEach((f) =>
        validateField(f as keyof typeof validators)
      );

      if (Object.values(errors).some((e) => e)) return;

      values.available = values.quantity > 0;
      emit("save-item", { ...values });
      router.push("/");
    };

    return { values, errors, validateField, submitForm, editItem };
  },
});
</script>

<style scoped>
.container {
  padding: 1rem;
}

.form-title {
  font-size: 24px;
  font-weight: 600;
  color: #333;
  margin-bottom: 20px;
  text-align: center;
  border-bottom: 2px solid #4a90e2;
  padding-bottom: 10px;
}

.item-form {
  max-width: 500px;
  margin: auto;
  background: white;
  padding: 1.5rem;
  border-radius: 8px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.1);
}

.form-label {
  display: block;
  margin-top: 1rem;
  font-weight: bold;
}

.form-input,
.form-textarea {
  width: 100%;
  margin-top: 0.5rem;
  padding: 0.6rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
  box-sizing: border-box;
}

.form-textarea {
  resize: vertical;
  min-height: 100px;
}

.btn {
  display: inline-block;
  width: 100%;
  padding: 0.8rem;
  margin-top: 1.5rem;
  border: none;
  border-radius: 6px;
  font-size: 1rem;
  font-weight: bold;
  background: #4a90e2;
  color: white;
  cursor: pointer;
}

.btn:hover {
  background: #357ab8;
}

.form-checkbox {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 15px;
  margin-top: 1rem;
}

.form-checkbox input[type="checkbox"] {
  width: 18px;
  height: 18px;
  cursor: pointer;
}

.form-checkbox label {
  color: #333;
  cursor: pointer;
}

.error {
  color: #e63946;
  font-size: 0.9rem;
  margin-top: 4px;
  margin-bottom: 8px;
  text-align: left;
  animation: fadeIn 0.2s ease-in-out;
}
</style>
