interface BiometricFrameProps {
    item: string;
}

export default function BiometricFrame({item}: BiometricFrameProps) {
  return (
    <div className="flex w-full @container p-4 justify-center">
      <div className="w-full max-w-xs aspect-square rounded-lg flex items-center justify-center bg-primary/5 overflow-hidden relative border border-primary/10">
        <div className="flex flex-col items-center justify-center">
          <div className="relative w-48 h-48 border-2 border-primary/20 rounded-3xl flex items-center justify-center">
            
            <span
              className="material-symbols-outlined text-[120px]! text-primary font-extralight"
            >
              {item}
            </span>

            <div className="absolute inset-0 border-2 border-primary rounded-3xl opacity-20"></div>

            <div className="absolute -top-2 -left-2 w-6 h-6 border-t-4 border-l-4 border-primary rounded-tl-lg"></div>
            <div className="absolute -top-2 -right-2 w-6 h-6 border-t-4 border-r-4 border-primary rounded-tr-lg"></div>
            <div className="absolute -bottom-2 -left-2 w-6 h-6 border-b-4 border-l-4 border-primary rounded-bl-lg"></div>
            <div className="absolute -bottom-2 -right-2 w-6 h-6 border-b-4 border-r-4 border-primary rounded-br-lg"></div>

          </div>
        </div>
      </div>
    </div>
  );
}
