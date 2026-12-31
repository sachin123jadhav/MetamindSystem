"use client";

import dynamic from "next/dynamic";

/** Loads the Ask AI demo only where it is shown, so its code is not part of the live site's pages. */
export const AskAiDemo = dynamic(() => import("./ask-ai-launcher").then((m) => m.AskAiLauncher), { ssr: false });
