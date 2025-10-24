import { twMerge } from 'tailwind-merge';
import clsx, { type ClassValue } from 'clsx';

export type WithElementRef<T, U extends HTMLElement = HTMLElement> = T & { ref?: U | null };

export function cn(...classes: ClassValue[]) {
	return twMerge(clsx(...classes));
}
