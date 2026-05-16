import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
	title: {
		default: "Analytics",
		template: "%s — Formsquid",
	},
	description:
		"Analyze your form responses with Formsquid Analytics. Gain insights, visualize trends, and make data-driven decisions with our open-source analytics tools.",
	applicationName: "Formsquid",
	authors: [{ name: "Drew Sepeczi", url: "https://drewsepeczi.xyz" }],
	creator: "Formsquid",
	publisher: "Formsquid",
	formatDetection: {
		email: false,
		address: false,
		telephone: false,
	},
	metadataBase: new URL("https://www.formsquid.com/dashboard/forms/analytics"),
	alternates: {
		canonical: "/dashboard/forms/analytics",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://www.formsquid.com/dashboard/forms/analytics",
		siteName: "Formsquid",
		title: "Analytics | Formsquid",
		description:
			"Visualize and analyze your form data with Formsquid Analytics. Unlock actionable insights and improve your workflow.",
		images: [
			{
				url: "https://av5on64jc4.ufs.sh/f/jYAIyA6pXignXLo3C0Y9Qowsp7KUqeRL5mnCNlb0zEZuj1F8",
				width: 1200,
				height: 630,
				alt: "Formsquid Analytics Dashboard",
				type: "image/png",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@Formsquid",
		creator: "@Formsquid",
		title: "Analytics | Formsquid",
		description:
			"Explore analytics for your forms and responses with Formsquid. Visualize trends and make informed decisions.",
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
		"analytics",
		"form analytics",
		"data visualization",
		"Formsquid analytics",
		"survey insights",
		"data trends",
		"form responses",
		"open source analytics",
		"dashboard",
		"data-driven decisions",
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
