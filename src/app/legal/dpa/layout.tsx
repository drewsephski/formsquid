import type { Metadata } from "next";

export const metadata: Metadata = {
	title: {
		default: "Data Processing Agreement (DPA)",
		template: "%s — Formsquid",
	},
	description:
		"Read the Data Processing Agreement (DPA) for Formsquid. Understand how we process and protect your data as part of our form builder services.",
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
		canonical: "/legal/dpa",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://www.formsquid.com/legal/dpa",
		siteName: "Formsquid",
		title: "Data Processing Agreement (DPA)",
		description:
			"Read the Data Processing Agreement (DPA) for Formsquid. Understand how we process and protect your data as part of our form builder services.",
		images: [
			{
				url: "https://av5on64jc4.ufs.sh/f/jYAIyA6pXignvHTImO0riILXEhq6B0JvATokfZO52GH7F1C4",
				width: 1200,
				height: 630,
				alt: "Formsquid DPA",
				type: "image/png",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@Formsquid",
		creator: "@Formsquid",
		title: "Data Processing Agreement (DPA)",
		description:
			"Read the Data Processing Agreement (DPA) for Formsquid. Understand how we process and protect your data as part of our form builder services.",
		images: [
			"https://av5on64jc4.ufs.sh/f/jYAIyA6pXignvHTImO0riILXEhq6B0JvATokfZO52GH7F1C4",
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
		"data processing agreement",
		"DPA",
		"Formsquid",
		"data protection",
		"compliance",
		"form builder",
		"user data",
		"privacy",
		"legal",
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
