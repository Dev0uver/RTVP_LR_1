import { createRouter, createWebHistory } from "vue-router";
import ItemList from "../components/ItemList/ItemList.vue";
import UpdateItem from "../components/UpdateItem/UpdateItem.vue";

const routes = [
  { path: "/", component: ItemList, props: true },
  { path: "/update-item", component: UpdateItem, props: true },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;