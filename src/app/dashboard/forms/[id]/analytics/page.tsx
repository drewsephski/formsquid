import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { FormAnalytics } from "@/components/forms/form-analytics/form-analytics";
import { Loader } from "@/components/ui/loader";
import { createClient } from "@/utils/supabase/server";

interface FormAnalyticsPageProps {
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

export default async function FormAnalyticsPage({
	params,
}: FormAnalyticsPageProps) {
	const { id } = await params;
	const { user, supabase } = await getAuthenticatedUser();

	const formResult = await supabase
		.from("forms")
		.select("*")
		.eq("id", id)
		.eq("user_id", user.id)
		.single();

	if (formResult.error || !formResult.data) {
		notFound();
	}

	return (
		<Suspense
			fallback={
				<div className="flex min-h-screen items-center justify-center">
					<Loader />
				</div>
			}
		>
			<FormAnalytics form={formResult.data} />
		</Suspense>
	);
}
