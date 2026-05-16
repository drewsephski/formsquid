import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
	title: {
		default: "Form Builder",
		template: "%s — Formsquid",
	},
	description:
		"Create and customize forms easily with Formsquid Form Builder. Drag and drop fields, configure settings, and launch powerful forms in minutes.",
	applicationName: "Formsquid",
	authors: [{ name: "Drew Sepeczi", url: "https://drewsepeczi.xyz" }],
	creator: "Formsquid",
	publisher: "Formsquid",
	formatDetection: {
		email: false,
		address: false,
		telephone: false,
	},
	metadataBase: new URL("https://www.formsquid.com/form-builder"),
	alternates: {
		canonical: "/form-builder",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://www.formsquid.com/form-builder",
		siteName: "Formsquid",
		title: "Form Builder | Formsquid",
		description:
			"Build forms visually with Formsquid Form Builder. Drag, drop, and configure fields to create forms for any use case.",
		images: [
			{
				url: "https://av5on64jc4.ufs.sh/f/4Qw2vQ4pXjF8b6CclqBuCRZ4q0fNIjAHEtS8p6bOXBvLzrKa",
				width: 1200,
				height: 630,
				alt: "Formsquid Form Builder Dashboard",
				type: "image/png",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@Formsquid",
		creator: "@Formsquid",
		title: "Form Builder | Formsquid",
		description:
			"Design and launch forms quickly with Formsquid Form Builder. Drag and drop interface for effortless form creation.",
		images: [
			"https://av5on64jc4.ufs.sh/f/4Qw2vQ4pXjF8b6CclqBuCRZ4q0fNIjAHEtS8p6bOXBvLzrKa",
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
		"drag and drop forms",
		"custom forms",
		"Formsquid form builder",
		"form creation",
		"survey builder",
		"online forms",
		"form customization",
		"no code forms",
		"form design",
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
