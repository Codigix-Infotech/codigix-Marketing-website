import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// A list page with a filter on it (/blog?tag=Seo, ?page=2, ?q=...) repeats the list. Its canonical address is the list page without the filter.
const FILTERS = ["author", "cat", "category", "filter", "limit", "month", "order", "orderby", "page", "paged", "per_page", "q", "query", "s", "search", "sort", "tag", "tags", "view", "year"];
const SITE = "https://codigix.co";

export function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const url = req.nextUrl;
  if (Array.from(url.searchParams.keys()).some((k) => FILTERS.includes(k.toLowerCase()))) {
    res.headers.set("Link", `<${SITE}${url.pathname}>; rel="canonical"`);
  }
  return res;
}

export const config = { matcher: ["/((?!_next|api|.*\\..*).*)"] };
