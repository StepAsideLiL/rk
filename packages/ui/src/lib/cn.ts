import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

type ClassName<State> = string | ((state: State) => string | undefined);

/**
 * Merge a component's default classes with a caller's `className`, including
 * the state-function form that ui-sdk parts accept.
 */
function cnPart<State>(base: ClassValue, className?: ClassName<State>): ClassName<State> {
  return typeof className === "function"
    ? (state) => cn(base, className(state))
    : cn(base, className);
}

export { cn, cnPart };
export type { ClassName };
