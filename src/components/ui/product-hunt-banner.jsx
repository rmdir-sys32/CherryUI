import { cn } from '@/lib/utils';
import { ExternalLink, X } from 'lucide-react';
import { useState } from 'react';

/**
 * ProductLaunchBanner - A flexible banner for announcing product launches on various platforms
 * 
 * @param {string} platform - Platform name (e.g., "Product Hunt", "Peerlist", "Hacker News")
 * @param {string} message - Main announcement message
 * @param {string} subMessage - Optional secondary message (hidden on mobile)
 * @param {string} link - URL to the launch page
 * @param {string} badgeImage - URL to the platform badge/banner image
 * @param {string} badgeAlt - Alt text for the badge image
 * @param {string} ctaText - Call-to-action button text (default: "Vote Now")
 * @param {string} bgGradient - Full Tailwind gradient class OR leave empty to use individual colors
 * @param {string} gradientFrom - Tailwind gradient start color (e.g., "orange-500" or "#FF6B35")
 * @param {string} gradientVia - Tailwind gradient middle color (e.g., "orange-600" or "#F7931E")
 * @param {string} gradientTo - Tailwind gradient end color (e.g., "red-500" or "#FF0000")
 * @param {string} className - Additional CSS classes
 */
export function ProductLaunchBanner({
    platform = "Product Hunt",
    message = "🎉 We're live!",
    subMessage = "Show your support and help us reach #1",
    link = "https://www.producthunt.com",
    badgeImage = null,
    badgeAlt = "Launch Badge",
    ctaText = "Vote Now",
    bgGradient = null, // Full gradient class like "bg-gradient-to-r from-orange-500 to-red-500"
    gradientFrom = "#FF6B35", // Hex color or Tailwind class
    gradientVia = "#F7931E",   // Hex color or Tailwind class
    gradientTo = "#FF0000",    // Hex color or Tailwind class
    className
}) {
    const [isVisible, setIsVisible] = useState(true);

    if (!isVisible) return null;

    // Determine if using custom hex colors or Tailwind classes
    const isHexColor = (color) => color && color.startsWith('#');
    const useCustomColors = isHexColor(gradientFrom) || isHexColor(gradientVia) || isHexColor(gradientTo);

    // Build gradient style
    const gradientStyle = useCustomColors ? {
        backgroundImage: `linear-gradient(to right, ${gradientFrom}, ${gradientVia}, ${gradientTo})`
    } : {};

    // Build gradient class for Tailwind
    const gradientClass = bgGradient || (!useCustomColors
        ? `bg-gradient-to-r from-${gradientFrom} via-${gradientVia} to-${gradientTo}`
        : '');

    return (
        <div
            className={cn(
                "fixed top-0 left-0 right-0 z-50",
                gradientClass,
                "border-b border-white/20 shadow-lg shadow-black/20",
                className
            )}
            style={useCustomColors ? gradientStyle : {}}
        >
            <div className="max-w-7xl mx-auto px-4 py-3">
                <div className="flex items-center justify-between gap-4">
                    {/* Left side - Badge/Image and Text */}
                    <div className="flex items-center gap-3 flex-1">
                        {/* Platform Badge/Image */}
                        {badgeImage ? (
                            <a
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex-shrink-0 hover:opacity-90 transition-opacity"
                            >
                                <img
                                    src={badgeImage}
                                    alt={badgeAlt}
                                    className="h-8 md:h-10 w-auto object-contain"
                                />
                            </a>
                        ) : (
                            <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/20">
                                <span className="text-white font-semibold text-sm">{platform}</span>
                            </div>
                        )}

                        {/* Message */}
                        <div className="hidden sm:flex items-center gap-2 flex-1">
                            <span className="text-white font-medium">
                                {message}
                            </span>
                            {subMessage && (
                                <span className="text-white/80 text-sm hidden md:inline">
                                    {subMessage}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Right side - CTA and Close */}
                    <div className="flex items-center gap-3">
                        {/* CTA Button */}
                        <a
                            href={link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group flex items-center gap-2 bg-white hover:bg-white/90 text-gray-900 font-semibold px-4 py-2 rounded-lg transition-all duration-200 hover:scale-105 hover:shadow-lg"
                        >
                            <span className="text-sm">{ctaText}</span>
                            <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                        </a>

                        {/* Close Button */}
                        <button
                            onClick={() => setIsVisible(false)}
                            className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                            aria-label="Close banner"
                        >
                            <X className="w-5 h-5 text-white/80 hover:text-white" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Animated gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer pointer-events-none" />
        </div>
    );
}

// Export alias for backward compatibility
export { ProductLaunchBanner as ProductHuntBanner };
