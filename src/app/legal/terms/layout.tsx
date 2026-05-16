import type { Metadata } from "next";

export const metadata: Metadata = {
	title: {
		default: "Terms of Service",
		template: "%s — Formsquid",
	},
	description:
		"Read the Terms of Service for Formsquid. Understand your rights and responsibilities when using our form builder platform.",
	applicationName: "Formsquid",
	authors: [{ name: "Drew Sepeczi", url: "https://drewsepeczi.xyz" }],
	creator: "Formsquid",
	publisher: "Formsquid",
	formatDetection: {
		email: false,
		address: false,
		telephone: false,
	},
	metadataBase: new URL("https://www.formsquid.com"),
	alternates: {
		canonical: "/legal/terms",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://www.formsquid.com/legal/terms",
		siteName: "Formsquid",
		title: "Terms of Service",
		description:
			"Read the Terms of Service for Formsquid. Understand your rights and responsibilities when using our form builder platform.",
		images: [
			{
				url: "https://av5on64jc4.ufs.sh/f/jYAIyA6pXign8rwg0dJ6jYoGBhnl8JANmxMVgaFScK4p9XOZ",
				width: 1200,
				height: 630,
				alt: "Formsquid Terms of Service",
				type: "image/png",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@Formsquid",
		creator: "@Formsquid",
		title: "Terms of Service",
		description:
			"Read the Terms of Service for Formsquid. Understand your rights and responsibilities when using our form builder platform.",
		images: [
			"https://av5on64jc4.ufs.sh/f/jYAIyA6pXign8rwg0dJ6jYoGBhnl8JANmxMVgaFScK4p9XOZ",
		],
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			"max-video-preview": -1,
			"max-image-preview": "large",
			"max-snippet": -1,
		},
	},
	icons: {
		icon: [{ url: "/favicon.ico" }],
	},
	keywords: [
		"terms of service",
		"terms",
		"Formsquid",
		"user agreement",
		"form builder",
		"user rights",
		"legal",
		"compliance",
		"platform rules",
	],
	category: "technology",
	classification: "Business Software",
};

export const viewport = {
	width: "device-width",
	initialScale: 1,
	maximumScale: 5,
	themeColor: [{ media: "(prefers-color-scheme: light)", color: "#ffffff" }],
};

export default function Layout({ children }: { children: React.ReactNode }) {
	return children;
}
