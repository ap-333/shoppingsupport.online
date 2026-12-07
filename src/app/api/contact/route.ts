import { handleForm } from "@/lib/formHandler";
export const runtime = "nodejs";
export const POST = (req: Request) => handleForm(req, "contact");
