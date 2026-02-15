interface StepIndicatorProps {
  total: number;
  current: number;
}

export default function StepIndicator({
  total,
  current,
}: StepIndicatorProps) {
  return (
    <div className="flex w-full flex-row items-center justify-center gap-2 py-6">
      {Array.from({ length: total }).map((_, index) => {
        // Step is active if its position (index + 1) is less than or equal to current
        const isActive = index + 1 <= current;

        return (
          <div
            key={index}
            className={`h-2 w-2 rounded-full transition-colors duration-300 ${
              isActive ? "bg-[#30B54A]" : "bg-gray-200"
            }`}
          />
        );
      })}
    </div>
  );
}