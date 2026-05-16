import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { FormSubmissions } from "@/components/forms/form-analytics/components/form-submissions";
import { Loader } from "@/components/ui/loader";
import { createClient } from "@/utils/supabase/server";

interface FormSubmissionsPageProps {
	params: Promise<{ id: string }>;
}

async function getAuthenticatedUser() {
	const supabase = await createClient();

	const {
		data: { user },
		error: userError,
	} = await supabase.auth.getUser();

	if (userError || !user) {
		redirect("/auth/signin");
	}

	return { user, supabase };
}

export default async function FormSubmissionsPage({
	params,
}: FormSubmissionsPageProps) {
	const { id } = await params;
	const { user, supabase } = await getAuthenticatedUser();

	const [formResult, submissionsResult] = await Promise.all([
		supabase
			.from("forms")
			.select("*")
			.eq("id", id)
			.eq("user_id", user.id)
			.single(),
		supabase
			.from("form_submissions")
			.select("*")
			.eq("form_id", id)
			.order("submitted_at", { ascending: false }),
	]);

	if (formResult.error || !formResult.data) {
		notFound();
	}

	const submissions = submissionsResult.data || [];

	return (
		<Suspense
			fallback={
				<div className="flex min-h-screen items-center justify-center">
					<Loader />
				</div>
			}
		>
			<FormSubmissions form={formResult.data} submissions={submissions} />
		</Suspense>
	);
}
