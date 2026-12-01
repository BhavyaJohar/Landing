import { siteConfig } from "@/lib/site";

/** Single source for public company identifiers, so every surface agrees. */
export const identifiers = {
  samStatus: "Active",
  uei: "LZQMAV479P59",
  cage: "178C5",
  naics: siteConfig.naics.join(" / "),
};
