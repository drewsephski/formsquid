import { notFound, redirect } from "next/navigation";
import { Suspense } from "react";
import { FormBuilder } from "@/components/form-builder/form-builder";
import { Loader } from "@/components/ui/loader";
import { createClient } from "@/utils/supabase/server";

interface FormBuilderPageProps {
	params: Promise<{ id: string }>;
}

async function getAuthenticatedUser() {
	const supabase = await createClient();

	const {
		data: { user },
		error: userError,
	} = await supabase.auth.getUser();

	if (userError || !user) {
		redirect("/login");
	}

	return { user, supabase };
}

export default async function FormBuilderPage({
	params,
}: FormBuilderPageProps) {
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
			<FormBuilder formId={id} />
		</Suspense>
	);
}
