import { createFileRoute } from "@tanstack/react-router";
import { AiSchoolSetup } from "@/components/AiSchoolSetup";
export const Route = createFileRoute("/_authenticated/onboarding")({ component: AiSchoolSetup });
