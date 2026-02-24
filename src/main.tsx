import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";

import Index from "./pages/Index";
import Destinations from "./pages/Destinations";
import Hotels from "./pages/Hotels";
import HotelDetail from "./pages/HotelDetail";
import DestinationHotels from "./pages/DestinationHotels";
import About from "./pages/About";
import ContactUs from "./pages/ContactUs";
import PrivacyPolicy from "./pages/PrivacyPolicy";
import TermsAndConditions from "./pages/TermsAndConditions";
import CancellationPolicy from "./pages/CancellationPolicy";
import NotFound from "./pages/NotFound";

import "./index.css";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path="/" element={<Index />} />
                    <Route path="/destinations" element={<Destinations />} />
                    <Route path="/hotels" element={<Hotels />} />
                    <Route path="/destination/:id" element={<DestinationHotels />} />
                    <Route path="/hotel/:id" element={<HotelDetail />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/contact" element={<ContactUs />} />
                    <Route path="/privacy-policy" element={<PrivacyPolicy />} />
                    <Route path="/terms" element={<TermsAndConditions />} />
                    <Route path="/cancellation-policy" element={<CancellationPolicy />} />
                    <Route path="*" element={<NotFound />} />
                </Routes>
            </BrowserRouter>
            <Toaster richColors position="top-right" />
        </QueryClientProvider>
    </StrictMode>
);
