import { SiteNav } from "./SiteNav";

/**
 * Site header for inner pages: a floating glass pill that is always visible.
 * (The home page renders `SiteNav` in its default "hero" mode instead.)
 * `forceSolid` is kept only so older call sites keep compiling.
 */
export function Header(_props: { forceSolid?: boolean }) {
  return <SiteNav mode="page" />;
}
