/**
 * Vercel Speed Insights Initialization
 * 
 * This file imports and initializes Vercel Speed Insights for tracking
 * web performance metrics on this portfolio site.
 * 
 * Documentation: https://vercel.com/docs/speed-insights
 */

import { injectSpeedInsights } from './node_modules/@vercel/speed-insights/dist/index.mjs';

// Initialize Speed Insights with default configuration
// This will automatically track web vitals and performance metrics
injectSpeedInsights({
    // Enable debug logging in development mode
    debug: true,
    
    // Optional: Sample rate (0.0 - 1.0). Set to 1.0 to track all visits.
    // sampleRate: 1.0,
    
    // Optional: Middleware to filter/modify events before sending
    // beforeSend: (event) => {
    //     // Return null to cancel the event
    //     // Return the event object to send it
    //     return event;
    // },
});

console.log('[Speed Insights] Initialized successfully');
