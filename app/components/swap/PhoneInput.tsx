interface PhoneInputProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function PhoneInput({ value, onChange }: PhoneInputProps) {
  return (
    <div className="w-full max-w-md space-y-4">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
          {/* Kenyan Flag */}
          <div className="w-6 h-4 bg-gray-200 rounded-sm flex items-center justify-center overflow-hidden">
            <div className="w-full h-full bg-linear-to-r from-black via-red-600 to-green-600 relative">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1.5 h-2 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
        </div>

        <input
          type="text"
          placeholder="07XX XXX XXX"
          value={value}
          onChange={onChange}
          className="block w-full pl-14 pr-4 py-4 bg-white border border-gray-300 rounded-lg text-gray-900 outline-none focus:ring-1 focus:ring-primary focus:border-primary text-lg transition-all"
        />
      </div>

      <p className="text-sm text-gray-500 px-1">
        Enter the phone number that needs a new SIM
      </p>

      <label className="flex items-center gap-3 pt-2 cursor-pointer group">
        <div className="relative flex items-center">
          <input
            type="checkbox"
            defaultChecked
            className="w-6 h-6 text-primary! border-gray-300 rounded-md focus:ring-primary! focus:ring-offset-0"
          />
        </div>
        <span className="text-gray-700 font-medium">This is my number</span>
      </label>
    </div>
  );
}
