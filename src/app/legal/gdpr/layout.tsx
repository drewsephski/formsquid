import type { Metadata } from "next";

export const metadata: Metadata = {
	title: {
		default: "GDPR Policy",
		template: "%s — Formsquid",
	},
	description:
		"Read the GDPR compliance policy for Formsquid. Learn how we protect your data, comply with EU regulations, and support your privacy rights.",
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
		canonical: "/legal/gdpr",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://www.formsquid.com/legal/gdpr",
		siteName: "Formsquid",
		title: "GDPR Policy",
		description:
			"Read the GDPR compliance policy for Formsquid. Learn how we protect your data, comply with EU regulations, and support your privacy rights.",
		images: [
			{
				url: "https://av5on64jc4.ufs.sh/f/jYAIyA6pXignhrc5N8DBT29Qu5klgESNMszwcjWdHV16L8yY",
				width: 1200,
				height: 630,
				alt: "Formsquid GDPR Policy",
				type: "image/png",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@Formsquid",
		creator: "@Formsquid",
		title: "GDPR Policy",
		description:
			"Read the GDPR compliance policy for Formsquid. Learn how we protect your data, comply with EU regulations, and support your privacy rights.",
		images: [
			"https://av5on64jc4.ufs.sh/f/jYAIyA6pXignhrc5N8DBT29Qu5klgESNMszwcjWdHV16L8yY",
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
		"GDPR",
		"privacy",
		"data protection",
		"compliance",
		"EU regulations",
		"Formsquid",
		"form builder privacy",
		"data rights",
		"user rights",
		"data security",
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
