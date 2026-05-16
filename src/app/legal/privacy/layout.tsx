import type { Metadata } from "next";

export const metadata: Metadata = {
	title: {
		default: "Privacy Policy",
		template: "%s — Formsquid",
	},
	description:
		"Read the Privacy Policy for Formsquid. Learn how we collect, use, and protect your personal data when you use our form builder services.",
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
		canonical: "/legal/privacy",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://www.formsquid.com/legal/privacy",
		siteName: "Formsquid",
		title: "Privacy Policy",
		description:
			"Read the Privacy Policy for Formsquid. Learn how we collect, use, and protect your personal data when you use our form builder services.",
		images: [
			{
				url: "https://av5on64jc4.ufs.sh/f/jYAIyA6pXignnnbuLKoBGdrcNZ1v6W3QOjouaypsXtEPR07S",
				width: 1200,
				height: 630,
				alt: "Formsquid Privacy Policy",
				type: "image/png",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@Formsquid",
		creator: "@Formsquid",
		title: "Privacy Policy",
		description:
			"Read the Privacy Policy for Formsquid. Learn how we collect, use, and protect your personal data when you use our form builder services.",
		images: [
			"https://av5on64jc4.ufs.sh/f/jYAIyA6pXignnnbuLKoBGdrcNZ1v6W3QOjouaypsXtEPR07S",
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
		"privacy",
		"data protection",
		"Formsquid",
		"form builder privacy",
		"user data",
		"data security",
		"personal information",
		"compliance",
		"user rights",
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
