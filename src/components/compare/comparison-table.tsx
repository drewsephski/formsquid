"use client";

import { Check, X, Bot, Zap, Shield, Lock, Infinity, Code2, Globe } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const competitors = [
	{
		name: "Formsquid",
		highlight: true,
		pricing: "Free: $0 (100 responses/mo)\nPro: $19/mo\nLifetime: $99",
		freeTier: "100 responses/mo, unlimited forms, AI builder (5/mo)",
		aiBuilder: true,
		openSource: true,
		selfHosted: true,
		templates: 20,
		api: true,
		customDomains: true,
		analytics: "Basic + Advanced",
		webhooks: true,
		branding: "Removable",
	},
	{
		name: "Typeform",
		highlight: false,
		pricing: "Free: 10 responses\nBasic: $29/mo\nPlus: $59/mo",
		freeTier: "10 responses only",
		aiBuilder: false,
		openSource: false,
		selfHosted: false,
		templates: 100,
		api: true,
		customDomains: true,
		analytics: "Basic",
		webhooks: true,
		branding: "Removable (paid)",
	},
	{
		name: "Tally",
		highlight: false,
		pricing: "Free: Unlimited\nPro: $29/mo\nBusiness: $59/mo",
		freeTier: "Unlimited responses",
		aiBuilder: false,
		openSource: false,
		selfHosted: false,
		templates: 50,
		api: true,
		customDomains: true,
		analytics: "Basic",
		webhooks: true,
		branding: "Removable (paid)",
	},
	{
		name: "Jotform",
		highlight: false,
		pricing: "Free: 5 forms, 100 responses\nStarter: $34/mo\nBronze: $39/mo",
		freeTier: "5 forms, 100 responses",
		aiBuilder: false,
		openSource: false,
		selfHosted: false,
		templates: 10000,
		api: true,
		customDomains: true,
		analytics: "Basic",
		webhooks: true,
		branding: "Removable (paid)",
	},
];

const features = [
	{
		name: "AI Form Builder",
		icon: Bot,
		description: "Describe your form in plain English",
	},
	{
		name: "Open Source",
		icon: Code2,
		description: "Transparent, auditable code",
	},
	{
		name: "Self-Hosted",
		icon: Shield,
		description: "Full data control & privacy",
	},
	{
		name: "Generous Free Tier",
		icon: Infinity,
		description: "100 responses/month, unlimited forms",
	},
	{
		name: "API & Webhooks",
		icon: Zap,
		description: "Full automation capabilities",
	},
	{
		name: "Custom Domains",
		icon: Globe,
		description: "White-label your forms",
	},
];

export default function ComparisonTable() {
	return (
		<div className="w-full max-w-7xl px-4 py-12 md:px-6">
			<div className="mb-12 text-center">
				<Badge className="mb-4" variant="secondary">
					Comparison
				</Badge>
				<h1 className="mb-4 font-semibold text-4xl tracking-tight md:text-5xl">
					Formsquid vs Competitors
				</h1>
				<p className="mx-auto max-w-2xl text-muted-foreground text-lg">
					See why Formsquid is the AI-first, open-source alternative to Typeform, Tally, and Jotform.
				</p>
			</div>

			<div className="mb-8 overflow-x-auto">
				<table className="w-full border-collapse">
					<thead>
						<tr className="border-b">
							<th className="left-0 bg-background p-4 text-left font-semibold text-sm md:sticky">
								Feature
							</th>
							{competitors.map((competitor) => (
								<th
									key={competitor.name}
									className={`p-4 text-center font-semibold text-sm ${competitor.highlight ? "bg-primary/10" : ""}`}
								>
									{competitor.name}
									{competitor.highlight && (
										<Badge className="ml-2" variant="default">
											Best Choice
										</Badge>
									)}
								</th>
							))}
						</tr>
					</thead>
					<tbody>
						{features.map((feature) => (
							<tr key={feature.name} className="border-b">
								<td className="left-0 bg-background p-4 md:sticky">
									<div className="flex items-center gap-2">
										<feature.icon className="size-4 text-primary" />
										<div>
											<div className="font-medium text-sm">{feature.name}</div>
											<div className="text-muted-foreground text-xs">{feature.description}</div>
										</div>
									</div>
								</td>
								{competitors.map((competitor) => {
									const hasFeature = (() => {
										switch (feature.name) {
											case "AI Form Builder":
												return competitor.aiBuilder;
											case "Open Source":
												return competitor.openSource;
											case "Self-Hosted":
												return competitor.selfHosted;
											case "Generous Free Tier":
												return competitor.freeTier === "100 responses/mo, unlimited forms, AI builder (5/mo)";
											case "API & Webhooks":
												return competitor.api;
											case "Custom Domains":
												return competitor.customDomains;
											default:
												return false;
										}
									})();

									return (
										<td
											key={`${competitor.name}-${feature.name}`}
											className={`p-4 text-center ${competitor.highlight ? "bg-primary/5" : ""}`}
										>
											{hasFeature ? (
												<Check className="mx-auto size-5 text-green-500" />
											) : (
												<X className="mx-auto size-5 text-muted-foreground/50" />
											)}
										</td>
									);
								})}
							</tr>
						))}
						<tr className="border-b">
							<td className="left-0 bg-background p-4 font-semibold text-sm md:sticky">
								Templates
							</td>
							{competitors.map((competitor) => (
								<td
									key={`${competitor.name}-templates`}
									className={`p-4 text-center text-sm ${competitor.highlight ? "bg-primary/5" : ""}`}
								>
									{competitor.templates}+
								</td>
							))}
						</tr>
						<tr className="border-b">
							<td className="left-0 bg-background p-4 font-semibold text-sm md:sticky">
								Pricing
							</td>
							{competitors.map((competitor) => (
								<td
									key={`${competitor.name}-pricing`}
									className={`whitespace-nowrap p-4 text-center text-xs ${competitor.highlight ? "bg-primary/5" : ""}`}
								>
									{competitor.pricing}
								</td>
							))}
						</tr>
						<tr>
							<td className="left-0 bg-background p-4 font-semibold text-sm md:sticky">
								Free Tier
							</td>
							{competitors.map((competitor) => (
								<td
									key={`${competitor.name}-free`}
									className={`whitespace-nowrap p-4 text-center text-xs ${competitor.highlight ? "bg-primary/5" : ""}`}
								>
									{competitor.freeTier}
								</td>
							))}
						</tr>
					</tbody>
				</table>
			</div>

			<div className="mt-12 rounded-lg border bg-muted/50 p-8 text-center">
				<h3 className="mb-2 font-semibold text-2xl">
					Ready to switch to Formsquid?
				</h3>
				<p className="mb-6 text-muted-foreground">
					Get started for free with 100 responses/month, unlimited forms, and AI-powered form building.
				</p>
				<Button asChild size="lg">
					<Link href="/login">
						Start Building for Free
					</Link>
				</Button>
			</div>
		</div>
	);
}
