<template>
  <div id="app" class="app">
    <AppHeader />
    <div class="content">
      <router-view v-slot="{ Component }">
        <component
          :is="Component"
          :items="items"
          @save-item="saveItem"
          @delete="deleteItem"
          @edit="editItem"
        />
      </router-view>
    </div>
    <AppFooter />
  </div>
</template>

<script lang="ts">
import { defineComponent, reactive, watch } from "vue";
import AppHeader from "./components/AppHeader/AppHeader.vue";
import AppFooter from "./components/AppFooter/AppFooter.vue";
import { useRouter } from "vue-router";
import { Item } from "./models/Item";

import "./assets/styles.css";

export default defineComponent({
  name: "App",
  components: { AppHeader, AppFooter },
  setup() {
    const router = useRouter();
    const items = reactive<Item[]>(
      JSON.parse(localStorage.getItem("items") || "[]")
    );

    watch(
      items,
      (newItems) => {
        localStorage.setItem("items", JSON.stringify(newItems));
      },
      { deep: true }
    );

    const saveItem = (item: Item) => {
      const index = items.findIndex((i) => i.sku === item.sku);
      if (index !== -1) {
        items[index] = item;
      } else {
        items.push(item);
      }
    };

    const deleteItem = (item: Item) => {
      const index = items.findIndex((i) => i.sku === item.sku);
      if (index !== -1) items.splice(index, 1);
    };

    const editItem = (item: Item) => {
      router.push({
        path: "/update-item",
        query: { editItem: JSON.stringify(item) },
      });
    };

    return { items, saveItem, editItem, deleteItem };
  },
});
</script>

<style>
.app {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.app > .content {
  flex: 1;
}
</style>
