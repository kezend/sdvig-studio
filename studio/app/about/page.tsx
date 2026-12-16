import {identity} from "@/lib/identity";
import Landing from "@/components/Landing";

export const dynamic = "force-dynamic";
export const metadata = { title: "О студии — Сдвиг" };

export default async function About() {
  return <Landing signedIn={!!(await identity())} />;
}
