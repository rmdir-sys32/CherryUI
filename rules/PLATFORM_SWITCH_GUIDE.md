# 🎨 Quick Platform Switch Guide

## Current Setup: Peerlist ✅

Your banner is currently configured for **Peerlist Launchpad** with:
- ✅ Peerlist badge image
- ✅ Green gradient (#00AA45 → #00C853 → #00E676)
- ✅ "View Launch" CTA
- ✅ Link to your Peerlist project

## Switch to Other Platforms

Just copy-paste these into your `App.jsx` to switch platforms!

### 🟠 Product Hunt
```jsx
import productHuntBadge from './assets/product-hunt-badge.svg'; // Add badge to assets first

<ProductLaunchBanner
  platform="Product Hunt"
  message="🎉 We're live on Product Hunt!"
  subMessage="Show your support and help us reach #1"
  link="https://www.producthunt.com/posts/cherrydb"
  badgeImage={productHuntBadge}
  badgeAlt="Product Hunt Badge"
  ctaText="Vote Now"
  gradientFrom="#FF6B35"
  gradientVia="#F7931E"
  gradientTo="#FF0000"
/>
```

### 🟠 Hacker News
```jsx
<ProductLaunchBanner
  platform="Hacker News"
  message="🚀 Launched on Hacker News!"
  subMessage="Join the discussion"
  link="https://news.ycombinator.com/item?id=12345678"
  badgeImage={null}
  ctaText="Discuss"
  gradientFrom="#FF6600"
  gradientVia="#FF7700"
  gradientTo="#FF8800"
/>
```

### 🔴 Reddit
```jsx
<ProductLaunchBanner
  platform="Reddit"
  message="🎊 Trending on Reddit!"
  subMessage="Upvote and join the conversation"
  link="https://reddit.com/r/programming/comments/..."
  badgeImage={null}
  ctaText="Upvote"
  gradientFrom="#FF4500"
  gradientVia="#FF5722"
  gradientTo="#FF6B35"
/>
```

### 🔵 Twitter/X
```jsx
<ProductLaunchBanner
  platform="Twitter"
  message="📢 Trending on Twitter!"
  subMessage="Retweet and help us spread the word"
  link="https://twitter.com/yourusername/status/..."
  badgeImage={null}
  ctaText="Retweet"
  gradientFrom="#1DA1F2"
  gradientVia="#0D8BD9"
  gradientTo="#0A7BC0"
/>
```

### ⚫ GitHub
```jsx
<ProductLaunchBanner
  platform="GitHub"
  message="⭐ Star us on GitHub!"
  subMessage="Check out the code and contribute"
  link="https://github.com/m-tabish/cherrydb"
  badgeImage={null}
  ctaText="Star on GitHub"
  gradientFrom="#24292e"
  gradientVia="#2f363d"
  gradientTo="#444d56"
/>
```

### 🔵 LinkedIn
```jsx
<ProductLaunchBanner
  platform="LinkedIn"
  message="💼 Featured on LinkedIn!"
  subMessage="Connect and share your thoughts"
  link="https://linkedin.com/posts/..."
  badgeImage={null}
  ctaText="View Post"
  gradientFrom="#0077B5"
  gradientVia="#0088CC"
  gradientTo="#0099DD"
/>
```

### 🟣 Dev.to
```jsx
<ProductLaunchBanner
  platform="DEV Community"
  message="✍️ Featured on DEV!"
  subMessage="Read our launch story"
  link="https://dev.to/yourusername/your-article"
  badgeImage={null}
  ctaText="Read More"
  gradientFrom="#8B5CF6"
  gradientVia="#A855F7"
  gradientTo="#C084FC"
/>
```

## Custom Colors

Want your own colors? Just use hex codes:

```jsx
<ProductLaunchBanner
  platform="Your Platform"
  message="Your message here"
  link="https://your-link.com"
  gradientFrom="#YOUR_COLOR_1"
  gradientVia="#YOUR_COLOR_2"
  gradientTo="#YOUR_COLOR_3"
/>
```

## Multiple Platforms

Show different banners on different days:

```jsx
function App() {
  // Change this to switch platforms
  const activePlatform = 'peerlist'; // 'peerlist', 'producthunt', 'hackernews', etc.
  
  return (
    <div>
      {activePlatform === 'peerlist' && (
        <ProductLaunchBanner
          platform="Peerlist"
          message="🚀 Launched on Peerlist!"
          link="https://peerlist.io/tabish/project/cherrydb"
          badgeImage={peerlistBadge}
          gradientFrom="#00AA45"
          gradientVia="#00C853"
          gradientTo="#00E676"
        />
      )}
      
      {activePlatform === 'producthunt' && (
        <ProductLaunchBanner
          platform="Product Hunt"
          message="🎉 We're live on Product Hunt!"
          link="https://www.producthunt.com/posts/cherrydb"
          gradientFrom="#FF6B35"
          gradientVia="#F7931E"
          gradientTo="#FF0000"
        />
      )}
      
      {/* Your app content */}
    </div>
  );
}
```

## Tips

1. **Keep one platform active at a time** - Don't overwhelm users
2. **Update the link** - Always use your actual launch URL
3. **Test colors** - Make sure text is readable
4. **Add badge images** - They look more professional
5. **Track clicks** - Add analytics to measure engagement

---

**Current:** Peerlist Launchpad with green gradient ✅
**To switch:** Just copy-paste one of the examples above!
