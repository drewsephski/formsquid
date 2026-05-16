import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
	title: {
		default: "Build forms, collect responses & analyze data effortlessly.",
		template: "%s — Formsquid",
	},
	description: "Build forms, collect responses & analyze data effortlessly.",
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
		canonical: "/",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://www.formsquid.com",
		siteName: "Formsquid",
		title: "Formsquid",
		description: "Build forms, collect responses & analyze data effortlessly.",
		images: [
			{
				url: "https://av5on64jc4.ufs.sh/f/jYAIyA6pXignXLo3C0Y9Qowsp7KUqeRL5mnCNlb0zEZuj1F8",
				width: 1200,
				height: 630,
				alt: "Formsquid",
				type: "image/png",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@Formsquid",
		creator: "@Formsquid",
		title: "Formsquid",
		description: "Build forms, collect responses & analyze data effortlessly.",
		images: [
			"https://av5on64jc4.ufs.sh/f/jYAIyA6pXignXLo3C0Y9Qowsp7KUqeRL5mnCNlb0zEZuj1F8",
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
		"form builder",
		"online forms",
		"surveys",
		"questionnaires",
		"open source",
		"typeform alternative",
		"google forms alternative",
		"form creator",
		"survey tool",
		"data collection",
		"Formsquid",
		"form software",
		"custom forms",
		"interactive forms",
		"form analytics",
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
