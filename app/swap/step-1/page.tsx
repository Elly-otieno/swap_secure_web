import Header from "../../components/layout/Header";
import StepOneForm from "../../components/swap/StepOneForm";

export default function StepOnePage() {
  return (
    <div className="bg-white min-h-screen flex flex-col">
      <Header title="Swap Secure" showBack />

      <StepOneForm />
    </div>
  );
}
