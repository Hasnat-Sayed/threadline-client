import { LoaderCircleIcon } from "lucide-react";

const GlobalLoading = () => {
  return (
    <div role="status" className="flex min-h-[60vh] items-center justify-center">
      <LoaderCircleIcon className="size-8 animate-spin text-primary" />
      <span className="sr-only">Loading</span>
    </div>
  );
};

export default GlobalLoading;
