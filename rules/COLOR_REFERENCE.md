# Product Launch Banner - Quick Color Reference

## Easy Color Customization

The banner supports **two ways** to set colors:

### Method 1: Hex Colors (Recommended for Brand Colors)
```jsx
<ProductLaunchBanner
  gradientFrom="#00AA45"
  gradientVia="#00C853"
  gradientTo="#00E676"
/>
```

### Method 2: Tailwind Classes
```jsx
<ProductLaunchBanner
  gradientFrom="orange-500"
  gradientVia="orange-600"
  gradientTo="red-500"
/>
```

### Method 3: Full Gradient Class (Most Control)
```jsx
<ProductLaunchBanner
  bgGradient="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500"
/>
```

## Platform Color Presets

### Peerlist (Green) ✅ CURRENT
```jsx
gradientFrom="#00AA45"
gradientVia="#00C853"
gradientTo="#00E676"
```

### Product Hunt (Orange to Red)
```jsx
gradientFrom="#FF6B35"
gradientVia="#F7931E"
gradientTo="#FF0000"
```
OR
```jsx
gradientFrom="orange-500"
gradientVia="orange-600"
gradientTo="red-500"
```

### Hacker News (Orange)
```jsx
gradientFrom="#FF6600"
gradientVia="#FF7700"
gradientTo="#FF8800"
```

### Reddit (Orange-Red)
```jsx
gradientFrom="#FF4500"
gradientVia="#FF5722"
gradientTo="#FF6B35"
```

### Twitter/X (Blue)
```jsx
gradientFrom="#1DA1F2"
gradientVia="#0D8BD9"
gradientTo="#0A7BC0"
```

### GitHub (Dark)
```jsx
gradientFrom="#24292e"
gradientVia="#2f363d"
gradientTo="#444d56"
```

### LinkedIn (Blue)
```jsx
gradientFrom="#0077B5"
gradientVia="#0088CC"
gradientTo="#0099DD"
```

### Dev.to (Purple)
```jsx
gradientFrom="#8B5CF6"
gradientVia="#A855F7"
gradientTo="#C084FC"
```

### Indie Hackers (Teal)
```jsx
gradientFrom="#0E7490"
gradientVia="#06B6D4"
gradientTo="#22D3EE"
```

## Custom Brand Colors

### Vibrant Gradients
```jsx
// Sunset
gradientFrom="#FF6B6B"
gradientVia="#FFB347"
gradientTo="#FFD93D"

// Ocean
gradientFrom="#667EEA"
gradientVia="#764BA2"
gradientTo="#F093FB"

// Forest
gradientFrom="#134E5E"
gradientVia="#71B280"
gradientTo="#A8E6CF"

// Fire
gradientFrom="#FF0080"
gradientVia="#FF8C00"
gradientTo="#FFD700"

// Ice
gradientFrom="#00D4FF"
gradientVia="#00B4D8"
gradientTo="#0096C7"
```

## Complete Example - Peerlist

```jsx
import peerlistBadge from './assets/launch-badge-peerlist.svg';

<ProductLaunchBanner
  platform="Peerlist"
  message="🚀 Launched on Peerlist!"
  subMessage="Check out CherryDB and show your support"
  link="https://peerlist.io/tabish/project/cherrydb"
  badgeImage={peerlistBadge}
  badgeAlt="Peerlist Launchpad Badge"
  ctaText="View Launch"
  gradientFrom="#00AA45"
  gradientVia="#00C853"
  gradientTo="#00E676"
/>
```

## Switching Platforms

### To Product Hunt:
```jsx
import productHuntBadge from './assets/product-hunt-badge.svg';

<ProductLaunchBanner
  platform="Product Hunt"
  message="🎉 We're live on Product Hunt!"
  link="https://www.producthunt.com/posts/cherrydb"
  badgeImage={productHuntBadge}
  ctaText="Vote Now"
  gradientFrom="#FF6B35"
  gradientVia="#F7931E"
  gradientTo="#FF0000"
/>
```

### To Hacker News:
```jsx
<ProductLaunchBanner
  platform="Hacker News"
  message="🚀 Launched on Hacker News!"
  link="https://news.ycombinator.com/item?id=12345"
  badgeImage={null}  // No badge, will show platform name
  ctaText="Discuss"
  gradientFrom="#FF6600"
  gradientVia="#FF7700"
  gradientTo="#FF8800"
/>
```

## Tips

1. **Use hex colors** for exact brand matching
2. **Use Tailwind classes** for quick prototyping
3. **Test on mobile** - colors look different on small screens
4. **Keep contrast high** - white text should be readable
5. **Match platform branding** - use official colors when possible

## Color Tools

- **Coolors.co** - Generate color palettes
- **ColorHunt.co** - Browse color schemes
- **Adobe Color** - Create gradients
- **Brand Colors** - Official brand colors

---

**Current Setup:** Peerlist Launchpad with green gradient ✅
