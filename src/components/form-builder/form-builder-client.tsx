"use client";

import dynamic from "next/dynamic";
import { Suspense } from "react";
import { FormBuilderSkeleton } from "@/components/form-builder/form-builder-skeleton";
import { useAuth } from "@/hooks/use-auth";

const FormBuilder = dynamic(
	() =>
		import("@/components/form-builder/form-builder").then((mod) => ({
			default: mod.FormBuilder,
		})),
	{
		ssr: false,
		loading: () => <FormBuilderSkeleton />,
	}
);

export default function FormBuilderClient() {
	const { user, loading } = useAuth();

	if (loading) {
		return <FormBuilderSkeleton />;
	}

	return (
		<Suspense fallback={<FormBuilderSkeleton />}>
			<FormBuilder />
		</Suspense>
	);
}
