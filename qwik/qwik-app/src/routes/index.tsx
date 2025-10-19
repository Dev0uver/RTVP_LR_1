import { component$, useStore, useVisibleTask$, $ } from "@builder.io/qwik";
import { useNavigate } from "@builder.io/qwik-city";

import type { Item } from "~/models/Item";
import { ItemList } from "~/components/ItemList/ItemList";

export default component$(() => {
  const store = useStore<{ items: Item[] }>({ items: [] });
  const navigate = useNavigate();

   useVisibleTask$(() => {
    const savedItems = localStorage.getItem("items");
    if (savedItems) {
      try {
        store.items = JSON.parse(savedItems);
      } catch (error) {
        console.error("Error parsing items from localStorage:", error);
        store.items = [];
      }
    }
  });

  const saveToStorage$ = $(() => {
    localStorage.setItem("items", JSON.stringify(store.items));
  });

  const deleteItem$ = $((sku: string) => {
    store.items = store.items.filter((i) => i.sku !== sku);
    saveToStorage$();
  });

  const handleEdit$ = $((item: Item) => {
    const query = new URLSearchParams({ editItem: JSON.stringify(item) }).toString();
    navigate(`/update-item?${query}`);
  });

  return (
    <>
      <ItemList items={store.items} onDelete$={deleteItem$} onEdit$={handleEdit$} />
    </>
  );
});