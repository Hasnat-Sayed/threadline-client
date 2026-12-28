import { ReactNode, Suspense } from "react";

type QuerySuspenseProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
  fallback: ReactNode;
  children: ReactNode;
};

async function KeyedSuspense({
  searchParams,
  fallback,
  children,
}: QuerySuspenseProps) {
  const query = await searchParams;

  return (
    <Suspense key={JSON.stringify(query)} fallback={fallback}>
      {children}
    </Suspense>
  );
}

// A normal <Suspense> shows its fallback only once. When just the URL query
// changes (search, filter, page 2) the old list stays until the new one is ready.
// A new "key" makes React start over, so the skeleton shows every time.
export function QuerySuspense(props: QuerySuspenseProps) {
  return (
    <Suspense fallback={props.fallback}>
      <KeyedSuspense {...props} />
    </Suspense>
  );
}
