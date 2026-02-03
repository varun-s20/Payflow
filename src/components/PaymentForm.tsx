import { createSignal, Show } from "solid-js";
import type { PaymentFormData, FormErrors } from "../types/PaymentTypes";
import {
  validateCardNumber,
  validateExpiryDate,
  validateCVV,
  validateAmount,
  validateCardholderName,
  formatCardNumber,
  formatExpiryDate,
} from "../utils/validation";

export default function PaymentForm() {
  const [formData, setFormData] = createSignal<PaymentFormData>({
    cardholderName: "",
    cardNumber: "",
    expiryDate: "",
    cvv: "",
    amount: "",
  });

  const [errors, setErrors] = createSignal<FormErrors>({});
  const [touched, setTouched] = createSignal<Set<string>>(new Set());

  const validateField = (
    name: keyof PaymentFormData,
    value: string,
  ): string | undefined => {
    switch (name) {
      case "cardholderName":
        return validateCardholderName(value)
          ? undefined
          : "Please enter a valid name (letters only)";
      case "cardNumber":
        return validateCardNumber(value)
          ? undefined
          : "Please enter a valid 16-digit card number";
      case "expiryDate":
        return validateExpiryDate(value)
          ? undefined
          : "Invalid expiry date (MM/YY format, future date)";
      case "cvv":
        return validateCVV(value) ? undefined : "CVV must be 3-4 digits";
      case "amount":
        return validateAmount(value) ? undefined : "Amount must be at least $1";
      default:
        return undefined;
    }
  };

  const handleInputChange = (name: keyof PaymentFormData, value: string) => {
    let processedValue = value;

    if (name === "cardNumber") {
      processedValue = formatCardNumber(value);
    } else if (name === "expiryDate") {
      processedValue = formatExpiryDate(value);
    } else if (name === "cvv") {
      processedValue = value.replace(/\D/g, "").substring(0, 4);
    } else if (name === "amount") {
      processedValue = value.replace(/[^\d.]/g, "");
    }

    setFormData({ ...formData(), [name]: processedValue });

    if (touched().has(name)) {
      const error = validateField(name, processedValue);
      setErrors({ ...errors(), [name]: error });
    }
  };

  const handleBlur = (name: keyof PaymentFormData) => {
    const newTouched = new Set(touched());
    newTouched.add(name);
    setTouched(newTouched);

    const error = validateField(name, formData()[name]);
    setErrors({ ...errors(), [name]: error });
  };

  const isFormValid = (): boolean => {
    const data = formData();
    return (
      validateCardholderName(data.cardholderName) &&
      validateCardNumber(data.cardNumber) &&
      validateExpiryDate(data.expiryDate) &&
      validateCVV(data.cvv) &&
      validateAmount(data.amount)
    );
  };

  const handleSubmit = (e: Event) => {
    e.preventDefault();

    const data = formData();
    const newErrors: FormErrors = {};
    let hasErrors = false;

    (Object.keys(data) as Array<keyof PaymentFormData>).forEach((key) => {
      const error = validateField(key, data[key]);
      if (error) {
        newErrors[key] = error;
        hasErrors = true;
      }
    });

    setErrors(newErrors);
    setTouched(new Set(Object.keys(data)));

    if (!hasErrors) {
      const transactionId =
        "TXN" +
        Date.now() +
        Math.random().toString(36).substring(2, 9).toUpperCase();
      const timestamp = new Date().toISOString();

      const params = new URLSearchParams({
        cardholderName: data.cardholderName,
        cardNumber: data.cardNumber,
        expiryDate: data.expiryDate,
        amount: data.amount,
        transactionId,
        timestamp,
      });

      window.location.href = `/receipt?${params.toString()}`;
    }
  };

  return (
    <div class="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans">
      <div class="max-w-[480px] w-full bg-white rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.08)] p-8 sm:p-10 border border-gray-100">
        {/* Header */}
        <div class="mb-10 text-center">
          <h1 class="text-2xl font-semibold text-gray-900 mb-2 tracking-tight">
            Payment Checkout
          </h1>
          <p class="text-[14px] text-gray-500 font-normal">
            Enter your card details to complete your payment.
          </p>
        </div>

        <form onSubmit={handleSubmit} class="space-y-6">
          {/* Cardholder Name */}
          <div class="space-y-2">
            <label
              for="cardholderName"
              class="block text-[14px] font-medium text-gray-800"
            >
              Name on Card
            </label>
            <input
              id="cardholderName"
              type="text"
              value={formData().cardholderName}
              onInput={(e) =>
                handleInputChange("cardholderName", e.currentTarget.value)
              }
              onBlur={() => handleBlur("cardholderName")}
              placeholder="John Doe"
              class={`w-full px-4 h-12 rounded-xl border text-gray-900 placeholder-gray-400 text-[15px] transition-all duration-200 outline-none
                ${
                  errors().cardholderName && touched().has("cardholderName")
                    ? "border-red-500 focus:ring-1 focus:ring-red-500"
                    : "border-gray-300 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 hover:border-gray-400"
                }`}
            />
            <Show
              when={errors().cardholderName && touched().has("cardholderName")}
            >
              <p class="text-xs text-red-600 mt-1.5">
                {errors().cardholderName}
              </p>
            </Show>
          </div>

          {/* Card Number */}
          <div class="space-y-2">
            <label
              for="cardNumber"
              class="block text-[14px] font-medium text-gray-800"
            >
              Card Number
            </label>
            <div class="relative group">
              <input
                id="cardNumber"
                type="text"
                value={formData().cardNumber}
                onInput={(e) =>
                  handleInputChange("cardNumber", e.currentTarget.value)
                }
                onBlur={() => handleBlur("cardNumber")}
                placeholder="1234 5678 9012 3456"
                maxLength={19}
                class={`w-full px-4 h-12 rounded-xl border text-gray-900 placeholder-gray-400 text-[15px] transition-all duration-200 outline-none pr-10
                  ${
                    errors().cardNumber && touched().has("cardNumber")
                      ? "border-red-500 focus:ring-1 focus:ring-red-500"
                      : "border-gray-300 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 hover:border-gray-400"
                  }`}
              />
              <div class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none transition-colors group-focus-within:text-gray-600">
                <svg
                  class="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <rect x="2" y="5" width="20" height="14" rx="2" />
                  <line x1="2" y1="10" x2="22" y2="10" />
                </svg>
              </div>
            </div>
            <Show when={errors().cardNumber && touched().has("cardNumber")}>
              <p class="text-xs text-red-600 mt-1.5">{errors().cardNumber}</p>
            </Show>
          </div>

          <div class="grid grid-cols-2 gap-5">
            {/* Expiry Date */}
            <div class="space-y-2">
              <label
                for="expiryDate"
                class="block text-[14px] font-medium text-gray-800"
              >
                Expiry Date
              </label>
              <input
                id="expiryDate"
                type="text"
                value={formData().expiryDate}
                onInput={(e) =>
                  handleInputChange("expiryDate", e.currentTarget.value)
                }
                onBlur={() => handleBlur("expiryDate")}
                placeholder="MM/YY"
                maxLength={5}
                class={`w-full px-4 h-12 rounded-xl border text-gray-900 placeholder-gray-400 text-[15px] transition-all duration-200 outline-none
                  ${
                    errors().expiryDate && touched().has("expiryDate")
                      ? "border-red-500 focus:ring-1 focus:ring-red-500"
                      : "border-gray-300 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 hover:border-gray-400"
                  }`}
              />
              <Show when={errors().expiryDate && touched().has("expiryDate")}>
                <p class="text-xs text-red-600 mt-1.5">{errors().expiryDate}</p>
              </Show>
            </div>

            {/* CVV */}
            <div class="space-y-2">
              <label
                for="cvv"
                class="block text-[14px] font-medium text-gray-800"
              >
                CVV
              </label>
              <div class="relative group">
                <input
                  id="cvv"
                  type="text"
                  value={formData().cvv}
                  onInput={(e) =>
                    handleInputChange("cvv", e.currentTarget.value)
                  }
                  onBlur={() => handleBlur("cvv")}
                  placeholder="123"
                  maxLength={4}
                  class={`w-full px-4 h-12 rounded-xl border text-gray-900 placeholder-gray-400 text-[15px] transition-all duration-200 outline-none pr-10
                    ${
                      errors().cvv && touched().has("cvv")
                        ? "border-red-500 focus:ring-1 focus:ring-red-500"
                        : "border-gray-300 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 hover:border-gray-400"
                    }`}
                />
                <div class="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none group-focus-within:text-gray-600 transition-colors">
                  <svg
                    class="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <circle cx="12" cy="12" r="9" stroke-width="1.5" />
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="1.5"
                      d="M12 16v.01M12 12a2 2 0 112-2"
                    />
                  </svg>
                </div>
              </div>
              <Show when={errors().cvv && touched().has("cvv")}>
                <p class="text-xs text-red-600 mt-1.5">{errors().cvv}</p>
              </Show>
            </div>
          </div>

          {/* Amount */}
          <div class="space-y-2">
            <label
              for="amount"
              class="block text-[14px] font-medium text-gray-800"
            >
              Payment Amount
            </label>
            <div class="relative group">
              <span class="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium text-[15px]">
                $
              </span>
              <input
                id="amount"
                type="text"
                value={formData().amount}
                onInput={(e) =>
                  handleInputChange("amount", e.currentTarget.value)
                }
                onBlur={() => handleBlur("amount")}
                placeholder="5,000.00"
                class={`w-full pl-8 pr-4 h-12 rounded-xl border text-gray-900 placeholder-gray-400 text-[15px] transition-all duration-200 outline-none
                  ${
                    errors().amount && touched().has("amount")
                      ? "border-red-500 focus:ring-1 focus:ring-red-500"
                      : "border-gray-300 focus:border-indigo-600 focus:ring-4 focus:ring-indigo-600/10 hover:border-gray-400"
                  }`}
              />
            </div>
            <Show when={errors().amount && touched().has("amount")}>
              <p class="text-xs text-red-600 mt-1.5">{errors().amount}</p>
            </Show>
          </div>

          {/* Submit Button */}
          <div class="pt-6">
            <button
              type="submit"
              disabled={!isFormValid()}
              class={`w-full py-3.5 px-4 rounded-full font-semibold text-white text-[16px] transition-all duration-200 shadow-md
                ${
                  isFormValid()
                    ? "bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg active:scale-[0.99]"
                    : "bg-indigo-600 opacity-60 cursor-not-allowed"
                }`}
            >
              Pay Now
            </button>
          </div>
        </form>

        {/* Footer Security Note */}
        <div class="mt-8 flex items-center justify-center gap-2 text-[12px] text-gray-400">
          <svg
            class="w-3.5 h-3.5 text-gray-400"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="1.5"
              d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
            />
          </svg>
          <span class="font-normal tracking-wide">
            Payments are securely processed.
          </span>
        </div>
      </div>
    </div>
  );
}
