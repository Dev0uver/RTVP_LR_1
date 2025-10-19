import { component$ } from "@builder.io/qwik";
import "./AppFooter.css";

export const AppFooter = component$(() => {
  return (
    <footer class="footer">
      <p class="footer-text">&copy; 2025 Каталог предметов</p>
    </footer>
  );
});