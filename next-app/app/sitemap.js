import { getIndexablePublicRoutePaths } from "../lib/admin/published-editorial";
import {isTradeDemoPath} from "../lib/oficios/catalog.mjs";
import { SITE_URL } from "../lib/seo/public-metadata";

export const revalidate = 60;

export default async function sitemap() {
  const paths = await getIndexablePublicRoutePaths();
  return paths.filter((path) => path !== '/ciudades' && !isTradeDemoPath(path)).map((path) => ({
    url: new URL(path, SITE_URL).toString(),
  }));
}
