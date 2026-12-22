import type { Metadata } from "next";

export const portfolioUrl = "https://gyurikim.netlify.app";
export const portfolioSocialTitle = "김규리 — Frontend Engineer";
export const portfolioSocialDescription = "React · Next.js · React Native 기반 웹·앱 개발 포트폴리오";

const portfolioImage = {
  url: `${portfolioUrl}/og/gyuri-kim-portfolio-20261222.jpg`,
  width: 1200,
  height: 630,
  alt: "김규리 프론트엔드 개발자 포트폴리오",
};

export function socialMetadata(
  path: string,
  title = portfolioSocialTitle,
  description = portfolioSocialDescription,
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      title,
      description,
      type: "website",
      url: new URL(path, portfolioUrl).toString(),
      siteName: "김규리 포트폴리오",
      locale: "ko_KR",
      images: [portfolioImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [{ url: portfolioImage.url, alt: portfolioImage.alt }],
    },
  };
}
