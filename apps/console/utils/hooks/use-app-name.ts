import { CONSOLE_BRAND_NAME } from "@/lib/product";
import {
	useWhitelabeling,
	useWhitelabelingPublic,
} from "@/utils/hooks/use-whitelabeling";

/**
 * Branded application name: a whitelabel app name wins when set, otherwise the
 * Console brand. Used for the browser tab, page titles and branded surfaces.
 */
export function useAppName(): string {
	const { config } = useWhitelabeling();
	return config?.appName || CONSOLE_BRAND_NAME;
}

/** Same as {@link useAppName}, for unauthenticated pages (error, reset, login…). */
export function useAppNamePublic(): string {
	const { config } = useWhitelabelingPublic();
	return config?.appName || CONSOLE_BRAND_NAME;
}
