// app/about-us/page.jsx

import { permanentRedirect } from "next/navigation";

export default function AboutUsRedirect() {
  permanentRedirect("/about");
}