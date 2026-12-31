import { Terminal, TypingAnimation } from "@/components/ui/terminal"

export default function AnimatedTerminal({ commands }: { commands: string }) {
  return <Terminal className="quick-terminal h-auto rounded-none border-0 bg-transparent max-w-none max-h-none" sequence startOnView>
    {commands.split("\n").map(cmd => <TypingAnimation key={cmd} className="terminal-command" duration={14}>{`$ ${cmd}`}</TypingAnimation>)}
  </Terminal>
}
