"use client";

import { Bot, FileText, MessageSquare, ShoppingCart, UserCheck, Calendar, Star, Mail, Phone, CheckCircle, AlertCircle, TrendingUp, Users, Briefcase, Heart, BookOpen, Zap, Code, Globe, Lock } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import React from "react";

interface Template {
	id: string;
	name: string;
	description: string;
	category: string;
	icon: any;
	fields: string[];
	popularity: number;
}

const templates: Template[] = [
	{
		id: "contact-form",
		name: "Contact Form",
		description: "Classic contact form with name, email, and message fields",
		category: "Business",
		icon: Mail,
		fields: ["Name", "Email", "Subject", "Message"],
		popularity: 95,
	},
	{
		id: "customer-feedback",
		name: "Customer Feedback",
		description: "Collect detailed feedback from your customers",
		category: "Business",
		icon: Star,
		fields: ["Rating", "Product/Service", "Comments", "Recommendation"],
		popularity: 88,
	},
	{
		id: "event-registration",
		name: "Event Registration",
		description: "Register attendees for your events",
		category: "Events",
		icon: Calendar,
		fields: ["Name", "Email", "Organization", "Dietary Requirements"],
		popularity: 85,
	},
	{
		id: "job-application",
		name: "Job Application",
		description: "Collect job applications and resumes",
		category: "HR",
		icon: Briefcase,
		fields: ["Name", "Email", "Position", "Resume Upload", "Cover Letter"],
		popularity: 82,
	},
	{
		id: "newsletter-signup",
		name: "Newsletter Signup",
		description: "Simple email subscription form",
		category: "Marketing",
		icon: Mail,
		fields: ["Email", "Name", "Interests"],
		popularity: 90,
	},
	{
		id: "survey-form",
		name: "Survey Form",
		description: "Comprehensive survey with multiple question types",
		category: "Research",
		icon: FileText,
		fields: ["Multiple Choice", "Rating Scale", "Open-ended", "Demographics"],
		popularity: 78,
	},
	{
		id: "support-ticket",
		name: "Support Ticket",
		description: "Submit and track support requests",
		category: "Support",
		icon: MessageSquare,
		fields: ["Name", "Email", "Issue Type", "Priority", "Description"],
		popularity: 75,
	},
	{
		id: "product-order",
		name: "Product Order",
		description: "Collect product orders and payments",
		category: "E-commerce",
		icon: ShoppingCart,
		fields: ["Product Selection", "Quantity", "Shipping Address", "Payment"],
		popularity: 70,
	},
	{
		id: "user-onboarding",
		name: "User Onboarding",
		description: "Onboard new users to your platform",
		category: "Product",
		icon: UserCheck,
		fields: ["Name", "Email", "Role", "Preferences", "Goals"],
		popularity: 72,
	},
	{
		id: "appointment-booking",
		name: "Appointment Booking",
		description: "Schedule appointments with clients",
		category: "Services",
		icon: Calendar,
		fields: ["Name", "Email", "Service Type", "Date/Time", "Notes"],
		popularity: 68,
	},
	{
		id: "bug-report",
		name: "Bug Report",
		description: "Report software bugs and issues",
		category: "Development",
		icon: AlertCircle,
		fields: ["Title", "Severity", "Description", "Steps to Reproduce", "Environment"],
		popularity: 65,
	},
	{
		id: "feature-request",
		name: "Feature Request",
		description: "Collect feature suggestions from users",
		category: "Product",
		icon: Zap,
		fields: ["Feature Name", "Description", "Use Case", "Priority"],
		popularity: 63,
	},
	{
		id: "testimonial-form",
		name: "Testimonial Form",
		description: "Collect customer testimonials",
		category: "Marketing",
		icon: Star,
		fields: ["Name", "Company", "Testimonial", "Permission to Use"],
		popularity: 60,
	},
	{
		id: "volunteer-signup",
		name: "Volunteer Signup",
		description: "Recruit volunteers for your cause",
		category: "Non-profit",
		icon: Heart,
		fields: ["Name", "Email", "Skills", "Availability", "Motivation"],
		popularity: 58,
	},
	{
		id: "course-enrollment",
		name: "Course Enrollment",
		description: "Enroll students in courses",
		category: "Education",
		icon: BookOpen,
		fields: ["Name", "Email", "Course Selection", "Experience Level", "Goals"],
		popularity: 62,
	},
	{
		id: "quote-request",
		name: "Quote Request",
		description: "Request price quotes for services",
		category: "Business",
		icon: Briefcase,
		fields: ["Name", "Company", "Service Needed", "Budget", "Timeline"],
		popularity: 55,
	},
	{
		id: "feedback-survey",
		name: "Feedback Survey",
		description: "Quick feedback survey with ratings",
		category: "Research",
		icon: TrendingUp,
		fields: ["Satisfaction Rating", "What Went Well", "What to Improve", "Suggestions"],
		popularity: 67,
	},
	{
		id: "contact-directory",
		name: "Contact Directory",
		description: "Build a contact directory",
		category: "Business",
		icon: Users,
		fields: ["Name", "Email", "Phone", "Department", "Location"],
		popularity: 52,
	},
	{
		id: "website-feedback",
		name: "Website Feedback",
		description: "Collect feedback on your website",
		category: "Product",
		icon: Globe,
		fields: ["Page URL", "Issue Type", "Description", "Browser/Device"],
		popularity: 50,
	},
	{
		id: "security-report",
		name: "Security Report",
		description: "Report security vulnerabilities",
		category: "Development",
		icon: Lock,
		fields: ["Vulnerability Type", "Description", "Impact", "Reproduction Steps", "Contact"],
		popularity: 45,
	},
];

const categories = Array.from(new Set(templates.map((t) => t.category)));

export default function TemplatesLibrary() {
	const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
	const [searchQuery, setSearchQuery] = React.useState("");

	const filteredTemplates = templates.filter((template) => {
		const matchesCategory = selectedCategory === "All" || template.category === selectedCategory;
		const matchesSearch = template.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
			template.description.toLowerCase().includes(searchQuery.toLowerCase());
		return matchesCategory && matchesSearch;
	});

	return (
		<div className="w-full max-w-7xl px-4 py-12 md:px-6">
			<div className="mb-12 text-center">
				<h1 className="mb-4 font-semibold text-4xl tracking-tight md:text-5xl">
					Form Templates Library
				</h1>
				<p className="mx-auto max-w-2xl text-muted-foreground text-lg">
					Start with professionally designed templates and customize them to fit your needs. Powered by AI for instant customization.
				</p>
			</div>

			<div className="mb-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
				<div className="flex flex-wrap gap-2">
					<Button
						onClick={() => setSelectedCategory("All")}
						variant={selectedCategory === "All" ? "default" : "outline"}
						size="sm"
					>
						All
					</Button>
					{categories.map((category) => (
						<Button
							key={category}
							onClick={() => setSelectedCategory(category)}
							variant={selectedCategory === category ? "default" : "outline"}
							size="sm"
						>
							{category}
						</Button>
					))}
				</div>
				<input
					type="text"
					placeholder="Search templates..."
					value={searchQuery}
					onChange={(e) => setSearchQuery(e.target.value)}
					className="w-full rounded-md border border-input bg-background px-4 py-2 text-sm md:w-64"
				/>
			</div>

			<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
				{filteredTemplates.map((template) => (
					<Card key={template.id} className="flex flex-col p-6 transition-all hover:shadow-lg">
						<div className="mb-4 flex items-start justify-between">
							<div className="flex size-12 items-center justify-center rounded-lg bg-primary/10">
								<template.icon className="size-6 text-primary" />
							</div>
							<Badge variant="secondary" className="text-xs">
								{template.category}
							</Badge>
						</div>
						<h3 className="mb-2 font-semibold text-lg">{template.name}</h3>
						<p className="mb-4 flex-1 text-muted-foreground text-sm">
							{template.description}
						</p>
						<div className="mb-4 flex flex-wrap gap-1">
							{template.fields.slice(0, 3).map((field) => (
								<span key={field} className="rounded bg-muted px-2 py-1 text-xs">
									{field}
								</span>
							))}
							{template.fields.length > 3 && (
								<span className="rounded bg-muted px-2 py-1 text-xs">
									+{template.fields.length - 3} more
								</span>
							)}
						</div>
						<Button asChild className="w-full" variant="outline">
							<Link href={`/ai-builder?template=${template.id}`}>
								Use This Template
							</Link>
						</Button>
					</Card>
				))}
			</div>

			<div className="mt-12 rounded-lg border bg-muted/50 p-8 text-center">
				<div className="mb-4 flex justify-center">
					<Bot className="size-12 text-primary" />
				</div>
				<h3 className="mb-2 font-semibold text-2xl">
					Don't see what you need?
				</h3>
				<p className="mb-6 text-muted-foreground">
					Describe your ideal form in plain English and let AI build it for you in seconds.
				</p>
				<Button asChild size="lg">
					<Link href="/ai-builder">
						Create with AI
					</Link>
				</Button>
			</div>
		</div>
	);
}
