import { component$ } from "@builder.io/qwik";
import { Link } from "@builder.io/qwik-city";
import "./AppHeader.css";

export const AppHeader = component$(() => {
  return (
    <header class="header">
      <h1 class="title">Каталог предметов</h1>
      <nav class="nav">
        <Link href="/" class="nav-link">
          Главная
        </Link>
        <Link href="/update-item" class="nav-link">
          Добавить предмет
        </Link>
      </nav>
    </header>
  );
});