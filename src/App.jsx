import { AnimatedGridPattern } from "@/components/ui/animated-grid-pattern";
import { cn } from "@/lib/utils";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import { Suspense } from "react";
import { Tweet } from "react-tweet";
import { Terminal } from './components/Terminal/Terminal';
function App() {
    return (
        <div className="relative flex min-h-screen flex-col items-center p-4 geist-mono py-20">
            <Analytics />
            <SpeedInsights />
            {/* Product Launch Banner - Peerlist Launchpad */}
            {/* <ProductLaunchBanner
                platform="Peerlist"
                message="🚀 Launched on Peerlist!"
                subMessage="Check out CherryDB and show your support"
                link="https://peerlist.io/tabish/project/cherrydb"
                badgeImage={peerlistBadge}
                badgeAlt="Peerlist Launchpad Badge"
                ctaText="View Launch"
                gradientFrom="green-600"
                gradientVia="green-600"
                gradientTo="green-600"
            /> */}
            {/* Background Gradient Mesh */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] h-[50%] w-[50%] rounded-full   blur-[120px]" />
                <div className="absolute bottom-[-10%] right-[-10%] h-[50%] w-[50%] rounded-full bg-black/30 blur-[120px]" />
                <div className="absolute top-[50%] left-[50%] h-[50%] w-[50%] translate-x-[-50%] translate-y-[-50%] rounded-full bg-black/20 blur-[100px]" />
            </div>

            {/* Grid Pattern */}
            <div
                className="absolute inset-0 z-0 opacity-20"
                style={{
                    backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                    maskImage: 'radial-gradient(circle at center, black, transparent 80%)'
                }}
            />

            <AnimatedGridPattern
                numSquares={30}
                maxOpacity={0.1}
                duration={3}
                repeatDelay={1}
                className={cn(
                    "[mask-image:radial-gradient(500px_circle_at_center,white,transparent)]",
                    "absolute inset-0 z-0 opacity-30"
                )}
            />

            {/* Main Content */}
            <div className="z-10 w-full max-w-3xl space-y-8">

                <div className="text-center space-y-2">
                    <div className="text-5xl  font-bold  text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50 flex flex-col justify-center items-center gap-2 mb-2 "> <a href="https://peerlist.io/tabish/project/cherrydb" target="_blank" rel="noreferrer">
                        <img
                            src="https://peerlist.io/api/v1/projects/embed/PRJH9OBE78R7QAD8KFAGN96D9PA6Q8?showUpvote=true&theme=dark"
                            alt="CherryDB"
                            className="w-full h-16"
                        />
                    </a>

                    </div>
                    <p className="text-white/60">
                        In-Memory Key-Value Store &bull;{' '}
                        <span className='inline-flex justify-center items-center gap-2 '>
                            <span className="text-green-400" >
                                Connected
                            </span>
                        </span>

                    </p>
                </div>

                <Terminal />
                <div className="flex flex-col justify-center items-center gap-2">
                    <div className="flex items-center gap-2">
                        <p className="text-white/60 font-bold">Use via 🐋</p>
                        <a href="https://hub.docker.com/r/mtabish/cherrydb" target="_blank" rel="noopener noreferrer" >
                            <img src="https://img.shields.io/badge/docker-mtabish%2Fcherrydb-blue.svg?logo=docker" alt="Docker Hub" />
                        </a>
                    </div>
                    <div>
                        <a href="https://gist.github.com/m-tabish/45b98213e65d69ddf87c80830c096cb8" target="_blank" rel="noopener noreferrer" >
                            <img src="https://img.shields.io/badge/How%20to%20use-black?style=for-the-badge&logo=github" alt="How to use" />
                        </a>
                    </div>
                </div>

            </div>

            {/* Community Buzz Section */}
            <div className="z-10 w-full max-w-3xl mt-16 mb-8">
                <div className="text-center mb-6">
                    <h2 className="text-2xl font-bold text-white/90 mb-2">💬 Community Buzz</h2>
                    <p className="text-white/60 text-sm">What people are saying about in-memory databases</p>
                </div>
                <div className="flex justify-center">
                    <div className="relative">
                        {/* Glow effect behind tweet */}
                        <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-cyan-500/10 to-blue-500/10 blur-xl rounded-2xl" />
                        <div className="relative">
                            <Suspense fallback={<div className="h-64 w-full bg-white/5 animate-pulse rounded-xl" />}>
                                <Tweet id="2018699882123448409" />
                            </Suspense>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    );
}

export default App;
