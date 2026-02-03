# Product Launch Banner - Complete Guide

## Overview

The `ProductLaunchBanner` is a flexible, reusable component for announcing your product launches on various platforms like Product Hunt, Hacker News, Reddit, Twitter, and more!

## Features

✨ **Fully Customizable** - Works with any platform
🖼️ **Image Support** - Add custom badge/banner images
🎨 **Custom Colors** - Customize gradient backgrounds
📱 **Responsive** - Looks great on all devices
🎯 **Dismissible** - Users can close the banner
⚡ **Animated** - Smooth shimmer effect
🔗 **Clickable** - Both badge and CTA button link to your launch

## Basic Usage

```jsx
import { ProductLaunchBanner } from '@/components/ui/product-hunt-banner';

function App() {
  return (
    <div>
      <ProductLaunchBanner
        platform="Product Hunt"
        message="🎉 We're live on Product Hunt!"
        link="https://www.producthunt.com/posts/your-product"
        ctaText="Vote Now"
      />
      {/* Your app content */}
    </div>
  );
}
```

## Props Reference

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `platform` | string | "Product Hunt" | Platform name (shown if no badge image) |
| `message` | string | "🎉 We're live!" | Main announcement message |
| `subMessage` | string | "Show your support..." | Secondary message (hidden on mobile) |
| `link` | string | "https://www.producthunt.com" | URL to your launch page |
| `badgeImage` | string | null | URL to badge/banner image |
| `badgeAlt` | string | "Launch Badge" | Alt text for badge image |
| `ctaText` | string | "Vote Now" | Call-to-action button text |
| `gradientFrom` | string | "orange-500" | Tailwind gradient start color |
| `gradientVia` | string | "orange-600" | Tailwind gradient middle color |
| `gradientTo` | string | "red-500" | Tailwind gradient end color |
| `className` | string | - | Additional CSS classes |

## Platform Examples

### 1. Product Hunt (with Badge Image)

```jsx
<ProductLaunchBanner
  platform="Product Hunt"
  message="🎉 We're live on Product Hunt!"
  subMessage="Show your support and help us reach #1"
  link="https://www.producthunt.com/posts/cherrydb"
  badgeImage="/badges/product-hunt-badge.svg"
  badgeAlt="Product Hunt Badge"
  ctaText="Vote Now"
  gradientFrom="orange-500"
  gradientVia="orange-600"
  gradientTo="red-500"
/>
```

### 2. Hacker News

```jsx
<ProductLaunchBanner
  platform="Hacker News"
  message="🚀 Launched on Hacker News!"
  subMessage="Join the discussion and share your thoughts"
  link="https://news.ycombinator.com/item?id=12345678"
  badgeImage="/badges/hackernews-badge.png"
  ctaText="Discuss"
  gradientFrom="orange-600"
  gradientVia="orange-700"
  gradientTo="orange-800"
/>
```

### 3. Reddit

```jsx
<ProductLaunchBanner
  platform="Reddit"
  message="🎊 We're trending on Reddit!"
  subMessage="Upvote and join the conversation"
  link="https://reddit.com/r/programming/comments/..."
  badgeImage="/badges/reddit-badge.png"
  ctaText="Upvote"
  gradientFrom="red-500"
  gradientVia="orange-600"
  gradientTo="orange-500"
/>
```

### 4. Twitter/X

```jsx
<ProductLaunchBanner
  platform="Twitter"
  message="📢 Trending on Twitter!"
  subMessage="Retweet and help us spread the word"
  link="https://twitter.com/yourusername/status/..."
  badgeImage="/badges/twitter-badge.png"
  ctaText="Retweet"
  gradientFrom="blue-400"
  gradientVia="blue-500"
  gradientTo="blue-600"
/>
```

### 5. Dev.to

```jsx
<ProductLaunchBanner
  platform="DEV Community"
  message="✍️ Featured on DEV!"
  subMessage="Read our launch story and leave a comment"
  link="https://dev.to/yourusername/your-article"
  badgeImage="/badges/devto-badge.png"
  ctaText="Read More"
  gradientFrom="purple-500"
  gradientVia="purple-600"
  gradientTo="indigo-600"
/>
```

### 6. Without Badge Image (Text Only)

```jsx
<ProductLaunchBanner
  platform="Indie Hackers"
  message="🎯 Launched on Indie Hackers!"
  subMessage="Share your feedback with us"
  link="https://www.indiehackers.com/product/your-product"
  badgeImage={null}  // No image, will show platform name
  ctaText="Check it out"
  gradientFrom="teal-500"
  gradientVia="cyan-600"
  gradientTo="blue-500"
/>
```

## Creating Badge Images

### Option 1: Use Official Platform Badges

Many platforms provide official badges you can use:

- **Product Hunt**: https://www.producthunt.com/badges
- **Hacker News**: Create custom badges at various badge generators
- **Reddit**: Use community-created badges

### Option 2: Create Your Own

You can create custom badges using:
- Figma, Canva, or Adobe Illustrator
- Online badge generators
- AI image generators (like the one in this tool!)

**Recommended Badge Dimensions:**
- Height: 32-40px (will auto-scale on mobile)
- Format: SVG (preferred) or PNG with transparent background
- Width: Flexible, but keep it reasonable (100-200px)

### Option 3: Generate with AI

Let me create a badge for you! Just ask:
```
"Generate a Product Hunt badge with orange background"
```

## Color Schemes

### Popular Platform Colors

**Product Hunt:**
```jsx
gradientFrom="orange-500"
gradientVia="orange-600"
gradientTo="red-500"
```

**Hacker News:**
```jsx
gradientFrom="orange-600"
gradientVia="orange-700"
gradientTo="orange-800"
```

**Reddit:**
```jsx
gradientFrom="red-500"
gradientVia="orange-600"
gradientTo="orange-500"
```

**Twitter/X:**
```jsx
gradientFrom="blue-400"
gradientVia="blue-500"
gradientTo="blue-600"
```

**GitHub:**
```jsx
gradientFrom="gray-700"
gradientVia="gray-800"
gradientTo="gray-900"
```

**LinkedIn:**
```jsx
gradientFrom="blue-600"
gradientVia="blue-700"
gradientTo="blue-800"
```

## Advanced Customization

### Custom Styling

Add custom classes via the `className` prop:

```jsx
<ProductLaunchBanner
  platform="Product Hunt"
  message="🎉 We're live!"
  link="https://www.producthunt.com"
  className="shadow-2xl border-2 border-white/30"
/>
```

### Conditional Rendering

Show banner only during launch week:

```jsx
function App() {
  const isLaunchWeek = true; // Set based on your logic
  
  return (
    <div>
      {isLaunchWeek && (
        <ProductLaunchBanner
          platform="Product Hunt"
          message="🎉 We're live on Product Hunt!"
          link="https://www.producthunt.com/posts/your-product"
        />
      )}
      {/* Your app content */}
    </div>
  );
}
```

### Multiple Platforms

Show different banners based on the day:

```jsx
function App() {
  const today = new Date().getDay();
  
  return (
    <div>
      {today === 1 && ( // Monday - Product Hunt
        <ProductLaunchBanner
          platform="Product Hunt"
          message="🎉 We're live on Product Hunt!"
          link="https://www.producthunt.com/posts/your-product"
          gradientFrom="orange-500"
          gradientVia="orange-600"
          gradientTo="red-500"
        />
      )}
      
      {today === 2 && ( // Tuesday - Hacker News
        <ProductLaunchBanner
          platform="Hacker News"
          message="🚀 Launched on Hacker News!"
          link="https://news.ycombinator.com/item?id=12345"
          gradientFrom="orange-600"
          gradientVia="orange-700"
          gradientTo="orange-800"
        />
      )}
      
      {/* Your app content */}
    </div>
  );
}
```

## Adding Badge Images to Your Project

### Step 1: Create a badges folder

```bash
mkdir public/badges
```

### Step 2: Add your badge images

Place your badge images in `public/badges/`:
- `product-hunt-badge.svg`
- `hackernews-badge.png`
- `reddit-badge.png`
- etc.

### Step 3: Reference in your component

```jsx
<ProductLaunchBanner
  badgeImage="/badges/product-hunt-badge.svg"
  // ... other props
/>
```

## Troubleshooting

### Badge Image Not Showing

1. Check the image path is correct
2. Ensure the image is in the `public` folder
3. Verify the image URL starts with `/` (e.g., `/badges/image.svg`)
4. Check browser console for 404 errors

### Colors Not Applying

The gradient colors use Tailwind's dynamic class generation. Make sure:
1. You're using valid Tailwind color names
2. The colors are in your Tailwind config's safelist (if using JIT mode)

If colors don't work, use the `className` prop instead:

```jsx
<ProductLaunchBanner
  className="bg-gradient-to-r from-[#ff6b35] via-[#f7931e] to-[#ff0000]"
  // ... other props
/>
```

### Banner Overlapping Content

The banner is fixed at the top. Add padding to your main content:

```jsx
<div className="pt-16"> {/* Adjust based on banner height */}
  {/* Your content */}
</div>
```

## Examples in Action

### Example 1: Product Hunt Launch Day

```jsx
<ProductLaunchBanner
  platform="Product Hunt"
  message="🎉 CherryDB is live on Product Hunt!"
  subMessage="Help us reach #1 Product of the Day"
  link="https://www.producthunt.com/posts/cherrydb"
  badgeImage="/badges/product-hunt-badge.svg"
  ctaText="Vote Now"
  gradientFrom="orange-500"
  gradientVia="orange-600"
  gradientTo="red-500"
/>
```

### Example 2: Hacker News Discussion

```jsx
<ProductLaunchBanner
  platform="Hacker News"
  message="🚀 CherryDB on Hacker News"
  subMessage="Join the discussion about in-memory databases"
  link="https://news.ycombinator.com/item?id=12345678"
  badgeImage="/badges/hn-badge.png"
  ctaText="Join Discussion"
  gradientFrom="orange-600"
  gradientVia="orange-700"
  gradientTo="orange-800"
/>
```

### Example 3: Reddit AMA

```jsx
<ProductLaunchBanner
  platform="Reddit"
  message="💬 AMA on r/programming"
  subMessage="Ask us anything about building CherryDB"
  link="https://reddit.com/r/programming/comments/..."
  badgeImage="/badges/reddit-snoo.png"
  ctaText="Ask Questions"
  gradientFrom="red-500"
  gradientVia="orange-600"
  gradientTo="orange-500"
/>
```

## Best Practices

1. **Keep messages concise** - They should be scannable at a glance
2. **Use emojis sparingly** - One or two max for visual interest
3. **Make CTAs action-oriented** - "Vote Now", "Join Discussion", "Read More"
4. **Match brand colors** - Use platform colors for authenticity
5. **Test on mobile** - Ensure the banner looks good on small screens
6. **Don't overuse** - Only show during active launch periods
7. **Track clicks** - Add analytics to measure engagement

## Analytics Integration

Track banner clicks:

```jsx
<ProductLaunchBanner
  platform="Product Hunt"
  message="🎉 We're live!"
  link="https://www.producthunt.com/posts/your-product"
  onClick={() => {
    // Track with your analytics tool
    analytics.track('Launch Banner Clicked', {
      platform: 'Product Hunt',
      timestamp: new Date()
    });
  }}
/>
```

---

**Need help?** Check out the examples above or ask for assistance!
