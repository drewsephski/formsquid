"use client";

import { Bot, ChevronRight, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import React from "react";

interface OnboardingTutorialProps {
	onComplete: () => void;
	onSkip: () => void;
}

export function OnboardingTutorial({ onComplete, onSkip }: OnboardingTutorialProps) {
	const [step, setStep] = React.useState(0);

	const steps = [
		{
			title: "Welcome to AI Form Builder",
			description: "Describe your form in plain English and let AI build it for you in seconds.",
			icon: Bot,
		},
		{
			title: "Be Specific",
			description: "Include details like field types, validation rules, and any special requirements.",
			icon: Bot,
		},
		{
			title: "Iterate & Refine",
			description: "Ask AI to modify your form - add fields, change styles, or adjust logic.",
			icon: Bot,
		},
	];

	const handleNext = () => {
		if (step < steps.length - 1) {
			setStep(step + 1);
		} else {
			onComplete();
		}
	};

	const currentStep = steps[step];

	return (
		<div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm p-4">
			<Card className="relative w-full max-w-md p-6">
				<Button
					onClick={onSkip}
					variant="ghost"
					size="icon"
					className="absolute right-4 top-4"
				>
					<X className="size-4" />
				</Button>

				<div className="mb-6 flex size-12 items-center justify-center rounded-full bg-primary/10">
					<currentStep.icon className="size-6 text-primary" />
				</div>

				<h3 className="mb-2 font-semibold text-2xl">{currentStep.title}</h3>
				<p className="mb-6 text-muted-foreground">{currentStep.description}</p>

				<div className="flex gap-2">
					<div className="flex gap-1">
						{steps.map((_, i) => (
							<div
								key={i}
								className={`h-1 flex-1 rounded-full ${
									i === step ? "bg-primary" : "bg-muted"
								}`}
							/>
						))}
					</div>
				</div>

				<div className="mt-6 flex gap-3">
					<Button onClick={onSkip} variant="outline" className="flex-1">
						Skip
					</Button>
					<Button onClick={handleNext} className="flex-1 gap-2">
						{step === steps.length - 1 ? "Get Started" : "Next"}
						<ChevronRight className="size-4" />
					</Button>
				</div>
			</Card>
		</div>
	);
}
