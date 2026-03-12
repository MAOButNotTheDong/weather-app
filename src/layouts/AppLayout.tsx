import { useState } from "react";
import { ErrorBoundary } from "react-error-boundary";
import type { useQuery } from "@tanstack/react-query";

import { useWeatherContext } from "../hooks/useWeatherContext";
import { ApiError } from "../types/errors";
import Header from "./Header";
import Main from "./Main";
import ErrorScreen from "../components/ErrorScreen";
import { toError } from "../lib/utils";

type QueryStatus = ReturnType<typeof useQuery>["status"];

function getAppError(
    cityQuery: {
        status: QueryStatus;
        error: Error | null;
    },
    weatherQuery: {
        status: QueryStatus;
        error: Error | null;
    },
): Error | null {
    if (weatherQuery.status === "error") return weatherQuery.error;
    if (cityQuery.status === "error" && !(cityQuery.error instanceof ApiError))
        return cityQuery.error;
    return null;
}

const AppLayout = () => {
    const { cityQuery, weatherQuery } = useWeatherContext();
    const [isErrorDismissed, setIsErrorDismissed] = useState(false);

    const appError = getAppError(cityQuery, weatherQuery);

    const hasPreviousData = weatherQuery.data != null;
    const showError = appError != null && !isErrorDismissed;

    const [prevError, setPrevError] = useState<Error | null>(null);
    if (appError !== prevError) {
        setPrevError(appError);
        setIsErrorDismissed(false);
    }

    return (
        <div className="mx-auto max-w-360 p-4 md:p-6 xl:px-28 xl:pt-12 xl:pb-20">
            <ErrorBoundary
                fallbackRender={({ error, resetErrorBoundary }) => (
                    <ErrorScreen
                        error={toError(error)}
                        onRetry={resetErrorBoundary}
                    />
                )}
            >
                <Header />
            </ErrorBoundary>
            {showError ? (
                <ErrorScreen
                    className="mt-12 xl:mt-16"
                    error={appError}
                    onGoBack={
                        hasPreviousData
                            ? () => setIsErrorDismissed(true)
                            : undefined
                    }
                    onRetry={() => weatherQuery.refetch()}
                />
            ) : (
                <>
                    <h1 className="mt-12 text-center font-display text-[52px] font-bold xl:mt-16">
                        How's the sky looking today?
                    </h1>
                    <ErrorBoundary
                        fallbackRender={({ error, resetErrorBoundary }) => (
                            <ErrorScreen
                                error={toError(error)}
                                onRetry={resetErrorBoundary}
                            />
                        )}
                    >
                        <Main className="mt-12 xl:mt-16" />
                    </ErrorBoundary>
                </>
            )}
        </div>
    );
};

export default AppLayout;
