import { useTerminal } from '../../hooks/useTerminal';
import { TerminalWindow } from '../ui/terminal-window';
import { TerminalInput } from './TerminalInput';
import { TerminalOutput } from './TerminalOutput';
export const Terminal = () => {
    const {
        history,
        input,
        setInput,
        handleKeyDown,
        isLoading,
        terminalEndRef,
        saveToLocal
    } = useTerminal();



    return (
        <TerminalWindow className="h-[500px] flex flex-col">
            <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 p-2 scroll-smooth">
                {/* Intro Message */}
                <pre className="mb-2 font-mono bg-gradient-to-r from-[#D20A2E] to-[#c9c9c9] bg-clip-text text-transparent overflow-x-auto text-[8px] xs:text-[10px] sm:text-xs md:text-sm leading-tight">{`
 ██████╗ ██╗  ██╗ ███████╗ ██████╗  ██████╗  ██╗   ██╗ ██████╗  ██████╗
██╔════╝ ██║  ██║ ██╔════╝ ██╔══██╗ ██╔══██╗ ╚██╗ ██╔╝ ██╔══██╗ ██╔══██╗
██║      ███████║ █████╗   ██████╔╝ ██████╔╝  ╚████╔╝  ██║  ██║ ██████╔╝
██║      ██╔══██║ ██╔══╝   ██╔══██╗ ██╔══██╗   ╚██╔╝   ██║  ██║ ██╔══██╗
╚██████╗ ██║  ██║ ███████╗ ██║  ██║ ██║  ██║    ██║    ██████╔╝ ██████╔╝
 ╚═════╝ ╚═╝  ╚═╝ ╚══════╝ ╚═╝  ╚═╝ ╚═╝  ╚═╝    ╚═╝    ╚═════╝  ╚═════╝
`}</pre>

                Type <span className="text-green-400">'HELP'</span> to see commands.


                {/* History */}
                {history.map((entry) => (
                    <TerminalOutput key={entry.id} entry={entry} />
                ))}

                {/* Input */}
                <TerminalInput
                    input={input}
                    onInputChange={setInput}
                    onKeyDown={handleKeyDown}
                    isLoading={isLoading}
                    saveToLocal={saveToLocal}
                />

                <div ref={terminalEndRef} className="h-1" />
            </div>
        </TerminalWindow>
    );
};
