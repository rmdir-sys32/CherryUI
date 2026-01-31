import { cn } from '../../utils/cn';

export const TerminalOutput = ({ entry }) => {
    const { command, response } = entry;
 
    return (
        <div className="mb-2 space-y-1">
            {/* Command Line */}
            <div className="flex gap-2 text-white/90">
                <span className="text-pink-500 font-bold">➜</span>
                <span className="opacity-90">{command}</span>
            </div>

            {/* Response Line */}
            {response && (
                <div className={cn(
                    "ml-6 whitespace-pre-wrap break-all",
                    response.type === 'error' ? "text-red-400" : "text-green-400"
                )}>
                    {response.output}
                </div>
            )}
        </div>
    );
};
