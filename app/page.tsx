import { listArticles } from "../lib/articles";
import { Portfolio } from "./components/Portfolio";

export default function Home() {
  const readingMinutes = Object.fromEntries(listArticles().map((article) => [article.slug, article.readingMinutes]));
  return <Portfolio readingMinutes={readingMinutes} />;
}
