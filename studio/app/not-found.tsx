import { identity } from "@/lib/identity";
import Site from "@/components/Site";
import s from "./not-found.module.css";

export default async function Missing() {
  return <Site page="missing" signedIn={!!(await identity())}>
    <main className={s.missing}>
      <h1>Страница недоступна</h1>
      <p>Проверьте адрес или найдите книгу в каталоге.</p>
      <a href="/catalog">Открыть каталог</a>
    </main>
  </Site>;
}
