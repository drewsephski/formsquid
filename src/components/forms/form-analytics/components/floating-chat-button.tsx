import Image from "next/image";
import type React from "react";

import { Button } from "@/components/ui/button";

import type { FloatingChatButtonProps } from "../types";

export const FloatingChatButton: React.FC<FloatingChatButtonProps> = ({
	onClick,
}) => (
	<div className="cursor-pointer">
		<Button
			className="fixed right-5 bottom-5 z-50 flex size-14 cursor-pointer items-center justify-center rounded-xl border border-border bg-transparent transition-all duration-200 hover:bg-transparent"
			onClick={onClick}
			size="icon"
		>
			<Image
				alt="Formsquid"
				className={"pointer-events-none cursor-pointer rounded-xl"}
				height={150}
				src="/squid.png"
				width={150}
			/>
		</Button>
	</div>
);
