import { Analytics } from "@vercel/analytics/react";
import logo from './assets/logo.png';
import { Terminal } from './components/Terminal/Terminal';
function App() {
    return (
        <div className="relative flex min-h-screen flex-col items-center justify-center p-4 overflow-hidden geist-mono max-h-screen ">
            <Analytics />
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

            {/* Main Content */}
            <div className="z-10 w-full max-w-3xl space-y-8 mt-16 ">
                <div className="text-center space-y-2">
                    <div className="text-5xl mt-20 font-bold tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-white/50 flex justify-center items-center gap-2 mb-2 p-2 ">
                        <img src={logo} alt="Logo" className="w-10 mt-1 rotate-x-[-5px] rotate-y-[5px] " />
                        <h1 className='geist-mono '>CherryDB</h1>
                    </div>
                    <p className="text-white/60">
                        In-Memory Key-Value Store &bull;{' '}
                        <span className='inline-flex justify-center items-center gap-2'>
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


        </div>
    );
}

export default App;
