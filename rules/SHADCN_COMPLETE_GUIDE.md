# Shadcn UI - Complete Installation Guide

## ✅ Current Status: FULLY CONFIGURED

Your CherryUI project now has shadcn/ui completely set up and ready to use!

## What's Already Installed

### Core Configuration Files
- ✅ `components.json` - Shadcn configuration
- ✅ `src/lib/utils.js` - Utility functions (cn helper)
- ✅ `tailwind.config.js` - Theme with CSS variables
- ✅ `src/index.css` - CSS variables for theming
- ✅ `vite.config.js` - Path aliases configured

### Dependencies Installed
- ✅ `clsx` - Conditional className utility
- ✅ `tailwind-merge` - Tailwind class merging
- ✅ `lucide-react` - Icon library
- ✅ `tailwindcss` - CSS framework
- ✅ `framer-motion` - Animation library

### Components Created
- ✅ `src/components/ui/animated-grid-pattern.jsx` - Magic UI component
- ✅ `src/components/ui/product-hunt-banner.jsx` - Product Hunt banner
- ✅ `src/components/ui/terminal-window.jsx` - Terminal component

## How to Add More Shadcn Components

You can now easily add any shadcn component using the CLI:

```bash
# Button component
npx shadcn@latest add button

# Card component
npx shadcn@latest add card

# Dialog/Modal component
npx shadcn@latest add dialog

# Input component
npx shadcn@latest add input

# Badge component
npx shadcn@latest add badge

# Dropdown Menu
npx shadcn@latest add dropdown-menu

# Tooltip
npx shadcn@latest add tooltip

# Tabs
npx shadcn@latest add tabs

# Alert
npx shadcn@latest add alert

# Avatar
npx shadcn@latest add avatar
```

## Popular Components for Your Project

Based on your CherryUI project, here are recommended components:

### 1. **Button** - For CTAs and actions
```bash
npx shadcn@latest add button
```

Usage:
```jsx
import { Button } from "@/components/ui/button"

<Button variant="default">Click me</Button>
<Button variant="outline">Outline</Button>
<Button variant="ghost">Ghost</Button>
```

### 2. **Card** - For content containers
```bash
npx shadcn@latest add card
```

Usage:
```jsx
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card"

<Card>
  <CardHeader>
    <CardTitle>CherryDB Stats</CardTitle>
  </CardHeader>
  <CardContent>
    <p>Your content here</p>
  </CardContent>
</Card>
```

### 3. **Badge** - For status indicators
```bash
npx shadcn@latest add badge
```

Usage:
```jsx
import { Badge } from "@/components/ui/badge"

<Badge>Connected</Badge>
<Badge variant="destructive">Disconnected</Badge>
<Badge variant="outline">Beta</Badge>
```

### 4. **Dialog** - For modals/popups
```bash
npx shadcn@latest add dialog
```

Usage:
```jsx
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"

<Dialog>
  <DialogContent>
    <DialogHeader>
      <DialogTitle>About CherryDB</DialogTitle>
    </DialogHeader>
    <p>Your content here</p>
  </DialogContent>
</Dialog>
```

### 5. **Tooltip** - For helpful hints
```bash
npx shadcn@latest add tooltip
```

Usage:
```jsx
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

<TooltipProvider>
  <Tooltip>
    <TooltipTrigger>Hover me</TooltipTrigger>
    <TooltipContent>
      <p>Helpful information</p>
    </TooltipContent>
  </Tooltip>
</TooltipProvider>
```

## Component Variants

Most shadcn components come with multiple variants:

### Button Variants
- `default` - Primary button
- `destructive` - Danger/delete actions
- `outline` - Outlined button
- `secondary` - Secondary actions
- `ghost` - Minimal button
- `link` - Link-styled button

### Badge Variants
- `default` - Default badge
- `secondary` - Secondary badge
- `destructive` - Error/warning badge
- `outline` - Outlined badge

## Theming

Your project uses CSS variables for theming. You can customize colors in `src/index.css`:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 0 0% 3.9%;
  --primary: 0 0% 9%;
  --primary-foreground: 0 0% 98%;
  /* ... more variables */
}

.dark {
  --background: 0 0% 3.9%;
  --foreground: 0 0% 98%;
  /* ... dark mode variables */
}
```

## Using the cn() Utility

The `cn()` utility from `@/lib/utils` helps merge Tailwind classes:

```jsx
import { cn } from "@/lib/utils"

<div className={cn(
  "base-class",
  condition && "conditional-class",
  "another-class"
)} />
```

## Path Aliases

Your project uses `@/` as an alias for `src/`:

```jsx
// Instead of:
import { Button } from "../../components/ui/button"

// You can use:
import { Button } from "@/components/ui/button"
```

## Complete Component List

Visit https://ui.shadcn.com/docs/components to see all available components:

- Accordion
- Alert
- Alert Dialog
- Aspect Ratio
- Avatar
- Badge
- Breadcrumb
- Button
- Calendar
- Card
- Carousel
- Checkbox
- Collapsible
- Combobox
- Command
- Context Menu
- Data Table
- Date Picker
- Dialog
- Drawer
- Dropdown Menu
- Form
- Hover Card
- Input
- Input OTP
- Label
- Menubar
- Navigation Menu
- Pagination
- Popover
- Progress
- Radio Group
- Resizable
- Scroll Area
- Select
- Separator
- Sheet
- Skeleton
- Slider
- Sonner
- Switch
- Table
- Tabs
- Textarea
- Toast
- Toggle
- Toggle Group
- Tooltip

## Example: Enhanced CherryDB UI

Here's how you could enhance your terminal with shadcn components:

```jsx
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"

function App() {
  return (
    <div>
      <ProductHuntBanner />
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <img src={logo} alt="Logo" className="w-8" />
            CherryDB
            <Badge variant="outline">v1.0.0</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Terminal />
          
          <div className="flex gap-2 mt-4">
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button>Connect</Button>
                </TooltipTrigger>
                <TooltipContent>
                  <p>Connect to CherryDB instance</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
            
            <Button variant="outline">Clear</Button>
            <Button variant="ghost">Help</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
```

## Troubleshooting

### Import Errors
If you get import errors, make sure:
1. Path aliases are configured in `vite.config.js`
2. The component is installed: `npx shadcn@latest add [component]`
3. You're using the correct import path: `@/components/ui/[component]`

### Styling Issues
1. Ensure Tailwind CSS is running: `npm run dev`
2. Check that CSS variables are defined in `src/index.css`
3. Verify `tailwind.config.js` includes the component paths

### Component Not Found
1. Install the component: `npx shadcn@latest add [component]`
2. Check the component exists in `src/components/ui/`
3. Verify the import statement is correct

## Resources

- **Shadcn UI Docs**: https://ui.shadcn.com
- **Component Examples**: https://ui.shadcn.com/examples
- **Themes**: https://ui.shadcn.com/themes
- **Blocks**: https://ui.shadcn.com/blocks
- **Tailwind CSS**: https://tailwindcss.com
- **Lucide Icons**: https://lucide.dev

---

**Shadcn is fully configured and ready to use!** 🎉 Start adding components to enhance your CherryUI project.
