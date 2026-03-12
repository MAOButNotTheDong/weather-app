import { cn } from "../lib/utils";
import { ApiError } from "../types/errors";
import ErrorIcon from "../assets/images/icon-error.svg?react";
import RetryIcon from "../assets/images/icon-retry.svg?react";
import Button from "./Button";

const SERVER_MESSAGE =
    "We couldn’t connect to the server (API error). Please try again in a few moments.";

interface Props {
    className?: string;
    error: Error | null;
    onRetry: () => void;
    onGoBack?: () => void;
}

const ErrorScreen = ({ className, error, onRetry, onGoBack }: Props) => {
    const message =
        error instanceof ApiError && error.type === "server"
            ? SERVER_MESSAGE
            : error?.message ?? SERVER_MESSAGE;

    return (
        <div className={cn("flex flex-col items-center gap-6", className)}>
            <ErrorIcon className="h-12.5 w-10.5 text-neutral-200" />
            <div className="flex flex-col items-center gap-2">
                <h2 className="font-display text-[52px] font-bold">
                    Something went wrong
                </h2>
                <p className="max-w-138.5 text-center text-xl text-neutral-200">
                    {message}
                </p>
            </div>
            <div className="flex items-center gap-3">
                {onGoBack && (
                    <Button size="md" variant="secondary" onClick={onGoBack}>
                        Go back
                    </Button>
                )}
                <Button size="md" onClick={onRetry}>
                    <RetryIcon className="size-4" />
                    Retry
                </Button>
            </div>
        </div>
    );
};

export default ErrorScreen;
