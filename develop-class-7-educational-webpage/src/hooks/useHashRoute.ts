import { useEffect, useState } from "react";

export type Route = { name: "home" } | { name: "exam"; slug: string };

export function parseHash(hash: string): Route {
  const clean = hash.replace(/^#\/?/, "");
  const examMatch = clean.match(/^exam\/([\w-]+)/);
  if (examMatch) return { name: "exam", slug: examMatch[1] };
  return { name: "home" };
}

export function useHashRoute() {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === "undefined" ? { name: "home" } : parseHash(window.location.hash),
  );

  useEffect(() => {
    const onHash = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  return route;
}
