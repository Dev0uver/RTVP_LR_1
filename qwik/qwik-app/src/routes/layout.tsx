import { component$, Slot } from "@builder.io/qwik";
import { AppHeader } from "~/components/AppHeader/AppHeader";
import { AppFooter } from "~/components/AppFooter/AppFooter";

export default component$(() => {
  return (
    <div class="App">
      <AppHeader />
      <main class="content">
        <Slot />
      </main>
      <AppFooter />
    </div>
  );
});