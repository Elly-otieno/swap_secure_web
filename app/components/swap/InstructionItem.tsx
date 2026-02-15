interface InstructionItemProps {
  icon: string;
  text: string;
}

export default function InstructionItem({
  icon,
  text,
}: InstructionItemProps) {
  return (
    <div className="flex items-center gap-4 bg-white px-4 py-3 rounded-lg shadow-sm">
      <div className="flex items-center gap-4 flex-1">
        <div className="text-primary flex items-center justify-center rounded-lg bg-primary/10 shrink-0 size-10">
          <span className="material-symbols-outlined">{icon}</span>
        </div>

        <p className="text-[#0d1b12] text-base font-medium leading-normal flex-1">
          {text}
        </p>
      </div>

      <div className="shrink-0">
        <span className="material-symbols-outlined text-primary">
          check_circle
        </span>
      </div>
    </div>
  );
}
