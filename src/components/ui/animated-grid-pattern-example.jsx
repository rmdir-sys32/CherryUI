// // Example usage of AnimatedGridPattern component
// // You can add this to your App.jsx to replace the static grid pattern

// import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
// import { cn } from "@/lib/utils";

// // Replace the static grid pattern div (lines 17-24 in App.jsx) with:
// <AnimatedGridPattern
//   numSquares={30}
//   maxOpacity={0.1}
//   duration={3}
//   repeatDelay={1}
//   className={cn(
//     "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
//     "inset-x-0 inset-y-[-30%] h-[200%] skew-y-12",
//   )}
// />

// // Or keep both for a layered effect:
// <>
//   {/* Static Grid */}
//   <div
//     className="absolute inset-0 z-0 opacity-20"
//     style={{
//       backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
//       backgroundSize: '40px 40px',
//       maskImage: 'radial-gradient(circle at center, black, transparent 80%)'
//     }}
//   />
  
//   {/* Animated Grid on top */}
//   <AnimatedGridPattern
//     numSquares={30}
//     maxOpacity={0.15}
//     duration={3}
//     repeatDelay={1}
//     className="absolute inset-0 z-0"
//   />
// </>
