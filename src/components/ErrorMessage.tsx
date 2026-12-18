interface Props {
  message: string;
  onRetry?: () => void;
}

/** Full-width error state with an optional retry. */
export default function ErrorMessage({ message, onRetry }: Props) {
  return (
    <div
      role="alert"
      className="flex min-h-[50vh] flex-col items-center justify-center gap-6 bg-neutral-700 p-8 text-center text-white"
    >
      <p className="text-3xl">{message}</p>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="rounded-md border-2 border-white px-4 py-1 text-xl transition-colors hover:bg-white hover:text-neutral-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Try again
        </button>
      )}
    </div>
  );
}
