import { defineComponents } from "blume";
import HeaderSearch from "./components/HeaderSearch.astro";

export default defineComponents({
  layout: { Search: HeaderSearch },
});
