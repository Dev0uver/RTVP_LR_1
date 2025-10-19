import { component$, QRL } from "@builder.io/qwik";
import { ItemCard } from "./ItemCard/ItemCard";
import type { Item } from "~/models/Item";
import "./ItemList.css"

type Props = {
  items: Item[];
  onDelete$: QRL<(sku: string) => void>;
  onEdit$: QRL<(item: Item) => void>;
};

export const ItemList = component$<Props>(({ items, onDelete$, onEdit$ }) => {
  return (
    <div class="container">
      {items.length === 0 ? (
        <p class="empty-message">Список пуст 😔</p>
      ) : (
        <div class="grid">
          {items.map((item) => (
            <ItemCard 
              key={item.sku} 
              item={item} 
              onDelete$={onDelete$} 
              onEdit$={onEdit$} 
            />
          ))}
        </div>
      )}
    </div>
  );
});