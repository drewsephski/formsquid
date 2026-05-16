import type { Metadata } from "next";
import "../globals.css";

export const metadata: Metadata = {
	title: {
		default: "Dashboard",
		template: "%s — Formsquid",
	},
	description:
		"Access your Formsquid dashboard to manage forms, view responses, and analyze your data. Streamline your workflow with our open-source form builder.",
	applicationName: "Formsquid",
	authors: [{ name: "Drew Sepeczi", url: "https://drewsepeczi.xyz" }],
	creator: "Formsquid",
	publisher: "Formsquid",
	formatDetection: {
		email: false,
		address: false,
		telephone: false,
	},
	metadataBase: new URL("https://www.formsquid.com/dashboard"),
	alternates: {
		canonical: "/dashboard",
	},
	openGraph: {
		type: "website",
		locale: "en_US",
		url: "https://www.formsquid.com/dashboard",
		siteName: "Formsquid",
		title: "Dashboard | Formsquid",
		description:
			"Manage your forms and responses in the Formsquid dashboard. Analyze data and streamline your workflow with our open-source form builder.",
		images: [
			{
				url: "https://av5on64jc4.ufs.sh/f/jYAIyA6pXignXLo3C0Y9Qowsp7KUqeRL5mnCNlb0zEZuj1F8",
				width: 1200,
				height: 630,
				alt: "Formsquid Dashboard",
				type: "image/png",
			},
		],
	},
	twitter: {
		card: "summary_large_image",
		site: "@Formsquid",
		creator: "@Formsquid",
		title: "Dashboard | Formsquid",
		description:
			"Access your Formsquid dashboard to manage forms, view responses, and analyze your data.",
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
		"dashboard",
		"form management",
		"form analytics",
		"Formsquid dashboard",
		"survey responses",
		"data analysis",
		"form builder",
		"open source",
		"form software",
		"workflow",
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
	return <>{children}</>;
}
