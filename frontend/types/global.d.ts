declare const process: { env: Record<string, string | undefined> };

declare namespace JSX {
  interface IntrinsicElements {
    [elemName: string]: any;
  }
}

declare module "react" {
  export type ReactNode = any;
  export type Dispatch<A> = (value: A) => void;
  export function useState<S>(initialState: S): [S, Dispatch<S | ((prevState: S) => S)>];
  export function useTransition(): [boolean, (callback: () => Promise<void> | void) => void];
}

declare module "react-dom" {
  export function useFormState<S>(
    action: (state: S, formData: FormData) => Promise<S>,
    initialState: S,
  ): [S, (formData: FormData) => void];
  export function useFormStatus(): { pending: boolean };
}

declare module "next/link" {
  const Link: any;
  export default Link;
}

declare module "next/navigation" {
  export function redirect(url: string): never;
  export function notFound(): never;
}

declare module "next/cache" {
  export const revalidatePath: any;
}
