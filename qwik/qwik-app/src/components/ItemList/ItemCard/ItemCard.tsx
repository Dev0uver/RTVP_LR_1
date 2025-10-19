import { component$, useStore, $, QRL } from "@builder.io/qwik";
import type { Item } from "~/models/Item";
import "./ItemCard.css";

type Props = {
  item: Item;
  onEdit$: QRL<(item: Item) => void>;
  onDelete$: QRL<(sku: string) => void>;
};

export const ItemCard = component$<Props>(({ item, onEdit$, onDelete$ }) => {
  const state = useStore({ showConfirm: false });

  const handleDelete$ = $(() => {
    onDelete$(item.sku);
    state.showConfirm = false;
  });

  return (
    <div class="card">
      <img src={item.imageUrl} alt={item.name} class="card-img" />
      <h2 class="card-title">{item.name}</h2>
      <p class="card-category"><strong>Категория:</strong> {item.category}</p>
      <p class="card-price"><strong>Цена:</strong> {item.price} ₽</p>
      <p class="card-quantity"><strong>Количество:</strong> {item.quantity} шт</p>
      <p class="card-sku"><strong>Артикул:</strong> {item.sku}</p>
      <p class="card-available">
        <strong>Наличие:</strong>{" "}
        {item.available ? (item.quantity > 10 ? "✅ В наличии" : "⚠️ Заканчивается") : "❌ Закончился"}
      </p>
      <p class="card-date"><strong>Добавлено:</strong> {item.createdAt}</p>
      <p class="card-email"><strong>Email поставщика:</strong> {item.email}</p>
      <p class="card-description">{item.description}</p>

      <div class="card-buttons">
        <button class="btn-edit" onClick$={() => onEdit$(item)}>✏️ Изменить</button>
        <button class="btn-delete" onClick$={() => (state.showConfirm = true)}>🗑 Удалить</button>
      </div>

      {state.showConfirm && (
        <div class="modal-overlay">
          <div class="modal">
            <p>Удалить «{item.name}»?</p>
            <div class="modal-buttons">
              <button class="btn-confirm" onClick$={handleDelete$}>Да</button>
              <button class="btn-cancel" onClick$={() => (state.showConfirm = false)}>Отмена</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
});