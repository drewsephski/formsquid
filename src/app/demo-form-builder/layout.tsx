import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
	title: {
		default: "Demo Form Builder",
		template: "%s — Formsquid",
	},
	description:
		"Try out the Formsquid Demo Form Builder. Experiment with building, editing, and managing forms in a live, interactive environment.",
	applicationName: "Formsquid",
	authors: [{ name: "Drew Sepeczi", url: "https://drewsepeczi.xyz" }],
	creator: "Formsquid",
	publisher: "Formsquid",
	formatDetection: {
		email: false,
		address: false,
		telephone: false,
	},
	metadataBase: new URL("https://www.formsquid.com/demo-form-builder"),
	alternates: {
		canonical: "/demo-form-builder",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://www.formsquid.com/demo-form-builder",
		siteName: "Formsquid",
		title: "Demo Form Builder | Formsquid",
		description:
			"Test and explore Formsquid's Demo Form Builder. Drag-and-drop fields, customize layouts, and see your changes in real time.",
		images: [
			{
				url: "https://av5on64jc4.ufs.sh/f/jYAIyA6pXignXLo3C0Y9Qowsp7KUqeRL5mnCNlb0zEZuj1F8",
				width: 1200,
				height: 630,
				alt: "Formsquid Demo Form Builder",
				type: "image/png",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@Formsquid",
		creator: "@Formsquid",
		title: "Demo Form Builder | Formsquid",
		description:
			"Experiment with Formsquid's Demo Form Builder. Build and customize forms instantly in a live demo.",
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
		"demo form builder",
		"form builder demo",
		"Formsquid demo",
		"interactive form builder",
		"form customization demo",
		"open source form builder",
		"live form editor",
		"form creation demo",
		"survey builder demo",
		"form management demo",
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
