import { component$ } from "@builder.io/qwik";
import type { DocumentHead } from "@builder.io/qwik-city";
import HomePage from "~/pages/home/home";

export default component$(() => {
  return (
   <HomePage/>
  );
});

export const head: DocumentHead = {
  title: "Food Delivery",
  meta: [
    {
      name: "description",
      content: "Qwik site description",
    },
  ],
};
