interface StepHeaderProps {
  step: number;
  total: number;
  title: string;
}

export default function StepHeader({
  step,
  total,
  title,
}: StepHeaderProps) {
  return (
    <>
      <h4 className="text-gray-500 text-sm font-medium leading-normal tracking-wide py-1 text-center">
        Step {step} of {total}
      </h4>

      <h3 className="text-gray-900 tracking-tight text-[20px] font-bold leading-tight text-center pb-8 pt-2">
        {title}
      </h3>
    </>
  );
}
