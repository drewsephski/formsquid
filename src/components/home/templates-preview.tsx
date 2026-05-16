import { FileText, Star, Calendar, Briefcase, Mail, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const featuredTemplates = [
	{
		name: "Contact Form",
		icon: Mail,
		description: "Classic contact form with name, email, and message",
		category: "Business",
	},
	{
		name: "Customer Feedback",
		icon: Star,
		description: "Collect detailed feedback from your customers",
		category: "Business",
	},
	{
		name: "Event Registration",
		icon: Calendar,
		description: "Register attendees for your events",
		category: "Events",
	},
	{
		name: "Job Application",
		icon: Briefcase,
		description: "Collect job applications and resumes",
		category: "HR",
	},
	{
		name: "Newsletter Signup",
		icon: Mail,
		description: "Simple email subscription form",
		category: "Marketing",
	},
	{
		name: "Survey Form",
		icon: FileText,
		description: "Comprehensive survey with multiple question types",
		category: "Research",
	},
];

export default function TemplatesPreview() {
	return (
		<section className="mx-auto w-full max-w-7xl px-4 py-24 md:px-6">
			<div className="mb-12 text-center">
				<h2 className="mb-4 font-semibold text-3xl tracking-tight md:text-4xl">
					Start with Professional Templates
				</h2>
				<p className="mx-auto max-w-2xl text-muted-foreground text-lg">
					Choose from 20+ professionally designed templates, or describe your form in plain English and let AI build it for you.
				</p>
			</div>

			<div className="mb-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
				{featuredTemplates.map((template) => (
					<Card key={template.name} className="flex flex-col p-6 transition-all hover:shadow-md">
						<div className="mb-4 flex size-12 items-center justify-center rounded-lg bg-primary/10">
							<template.icon className="size-6 text-primary" />
						</div>
						<h3 className="mb-2 font-semibold text-lg">{template.name}</h3>
						<p className="mb-4 flex-1 text-muted-foreground text-sm">
							{template.description}
						</p>
						<span className="text-muted-foreground text-xs">{template.category}</span>
					</Card>
				))}
			</div>

			<div className="flex justify-center">
				<Button asChild size="lg" variant="outline">
					<Link href="/templates" className="gap-2">
						View All Templates
						<ArrowRight className="size-4" />
					</Link>
				</Button>
			</div>
		</section>
	);
}
