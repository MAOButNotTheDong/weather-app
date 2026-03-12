import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { WeatherProvider } from "./context/WeatherProvider";
import AppLayout from "./layouts/AppLayout";

const queryClient = new QueryClient();

const App = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <WeatherProvider>
                <AppLayout />
            </WeatherProvider>
        </QueryClientProvider>
    );
};

export default App;
