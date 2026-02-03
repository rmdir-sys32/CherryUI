import { cn } from '../../utils/cn';

export const TerminalWindow = ({ children, className }) => {
    return (
        <div className={cn(
            "relative w-full max-w-3xl overflow-hidden rounded-xl border border-white/10 bg-black/80 shadow-2xl backdrop-blur-sm", 
            className
        )}>
            {/* Header / Title Bar */}
            <div className="flex items-center gap-2 border-b border-white/5 bg-white/5 px-4 py-3">
                <div className="flex gap-1.5">
                    <div className="h-3 w-3 rounded-full bg-[#ff5f56]" />
                    <div className="h-3 w-3 rounded-full bg-[#ffbd2e]" />
                    <div className="h-3 w-3 rounded-full bg-[#27c93f]" />
                </div>
                <div className="ml-2 text-xs font-medium text-white/50">
                    cherrydb — terminal
                </div>
            </div>

            {/* Content Area */}
            <div className="p-4 font-mono text-sm">
                {children}
            </div>
        </div>
    );
};
