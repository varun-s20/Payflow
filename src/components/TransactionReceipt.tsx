import { createSignal, onMount, Show, type Component } from "solid-js";
import type { Transaction } from "../types/PaymentTypes";
import { maskCardNumber } from "../utils/validation";

// --- Components ---

const PaytmCheckmark = () => (
  <div class="relative w-20 h-20 flex items-center justify-center">
    {/* Circle Animation */}
    <div class="absolute inset-0 bg-green-50 rounded-full animate-scale-in" />
    <div class="absolute inset-0 border-2 border-green-400 rounded-full animate-circle-draw opacity-0" />

    {/* Checkmark SVG */}
    <svg class="w-8 h-8 relative z-10" fill="none" viewBox="0 0 24 24">
      <path
        class="animate-check-draw"
        stroke="#10B981"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
        d="M5 13l4 4L19 7"
        stroke-dasharray="24"
        stroke-dashoffset="24"
      />
    </svg>
    <style>
      {`
        @keyframes scale-in {
          0% { transform: scale(0); opacity: 0; }
          60% { transform: scale(1.1); opacity: 1; }
          100% { transform: scale(1); opacity: 1; }
        }
        @keyframes check-draw {
          0% { stroke-dashoffset: 24; }
          100% { stroke-dashoffset: 0; }
        }
        .animate-scale-in {
          animation: scale-in 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
        }
        .animate-check-draw {
          animation: check-draw 0.4s ease-out 0.4s forwards;
        }
      `}
    </style>
  </div>
);

interface ReceiptInvoiceProps {
  transaction: Transaction;
  onClose: () => void;
}

const ReceiptInvoice: Component<ReceiptInvoiceProps> = (props) => {
  const formatDate = (isoString: string) => {
    const date = new Date(isoString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  const formatedAmount = () => parseFloat(props.transaction.amount).toFixed(2);

  return (
    <div class="fixed inset-0 z-50 overflow-y-auto bg-black/40 backdrop-blur-sm print:bg-white print:static">
      <div class="flex min-h-full items-center justify-center p-4 text-center print:items-start print:p-0">
        <div class="relative w-full max-w-2xl transform overflow-hidden rounded-lg bg-white text-left shadow-2xl transition-all print:w-full print:max-w-none print:shadow-none animate-fade-in-up my-8 print:my-0">
          {/* Action Header - Hidden when printing */}
          <div class="bg-gray-50 border-b border-gray-200 px-6 py-4 flex items-center justify-end gap-3 print:hidden">
            <button
              onClick={() => window.print()}
              class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
            >
              <svg
                class="w-4 h-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z"
                />
              </svg>
              Print
            </button>
            <button
              onClick={props.onClose}
              class="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors"
            >
              <svg
                class="w-5 h-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
              Close
            </button>
          </div>

          {/* Invoice Body */}
          <div class="p-10 sm:p-14 text-gray-900 print:p-8">
            {/* Header Section */}
            <div class="flex justify-between items-start mb-12">
              <div>
                <div class="flex items-center gap-3 mb-2">
                  <h1 class="text-xl font-bold">varun@billeasy</h1>
                </div>
                <p class="text-sm text-gray-500">varun@billeasy.com</p>
              </div>
              <div class="text-right">
                <div class="inline-block px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded mb-2">
                  PAID
                </div>
                <div class="text-[11px] text-gray-500 font-medium tracking-wide">
                  RECEIPT #
                </div>
                <div class="text-sm font-bold mb-1">
                  {props.transaction.transactionId}
                </div>
                <div class="text-[11px] text-gray-500 font-medium tracking-wide">
                  DATE
                </div>
                <div class="text-sm font-bold">
                  {formatDate(props.transaction.timestamp)}
                </div>
              </div>
            </div>

            <hr class="border-gray-200 mb-8" />

            {/* Bill To & Payment Method */}
            <div class="flex justify-between mb-16">
              <div>
                <div class="text-[11px] text-gray-500 font-medium tracking-wide mb-3">
                  BILL TO
                </div>
                <div class="text-base font-bold text-gray-900 mb-1">
                  {props.transaction.cardholderName}
                </div>
                <div class="text-sm text-gray-500">john.doe@email.com</div>
              </div>
              <div class="text-right">
                <div class="text-[11px] text-gray-500 font-medium tracking-wide mb-3">
                  PAYMENT METHOD
                </div>
                <div class="flex items-center justify-end gap-2 text-sm text-gray-900 font-medium">
                  <svg
                    class="w-4 h-4 text-gray-500"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <rect x="2" y="5" width="20" height="14" rx="2" />
                    <line x1="2" y1="10" x2="22" y2="10" />
                  </svg>
                  **** **** **** {props.transaction.cardNumber.slice(-4)}
                </div>
              </div>
            </div>

            {/* Line Items */}
            <div class="mb-10">
              <div class="flex justify-between items-center pb-3 border-b border-gray-200 mb-6">
                <div class="text-[11px] text-gray-500 font-bold tracking-wider">
                  DESCRIPTION
                </div>
                <div class="text-[11px] text-gray-500 font-bold tracking-wider w-20 text-center">
                  QTY
                </div>
                <div class="text-[11px] text-gray-500 font-bold tracking-wider w-32 text-right">
                  AMOUNT
                </div>
              </div>
              <div class="flex justify-between items-start py-2">
                <div class="flex-1 pr-8">
                  <div class="text-sm font-bold text-gray-900 mb-1">
                    Premium SaaS Plan
                  </div>
                  <div class="text-xs text-gray-500 leading-relaxed">
                    Yearly subscription (Oct 2025 - Oct 2026) including all
                    features.
                  </div>
                </div>
                <div class="text-sm text-gray-600 w-20 text-center">1</div>
                <div class="text-sm font-bold text-gray-900 w-32 text-right">
                  ${formatedAmount()}
                </div>
              </div>
            </div>

            <hr class="border-gray-200 mb-6" />

            {/* Totals */}
            <div class="flex justify-end mb-16">
              <div class="w-64 space-y-3">
                <div class="flex justify-between text-sm">
                  <span class="text-gray-500">Subtotal</span>
                  <span class="text-gray-900 font-medium">
                    ${formatedAmount()}
                  </span>
                </div>
                <div class="flex justify-between text-sm">
                  <span class="text-gray-500">Tax (0%)</span>
                  <span class="text-gray-900 font-medium">$0.00</span>
                </div>
                <div class="flex justify-between text-lg pt-4 border-t border-gray-100">
                  <span class="font-bold text-gray-900">Total</span>
                  <span class="font-bold text-gray-900">
                    ${formatedAmount()}
                  </span>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div class="text-center text-xs text-gray-400">
              <p class="mb-1">
                If you have any questions about this receipt, please contact our
                support team at support@billeasy.com.
              </p>
              <p>Billeasy Inc, 123 Tech Avenue, San Francisco, CA 94105</p>
            </div>
          </div>
        </div>
      </div>
      <style>
        {`
          @keyframes fade-in-up {
            0% { opacity: 0; transform: translateY(10px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-up {
            animation: fade-in-up 0.3s ease-out forwards;
          }
        `}
      </style>
    </div>
  );
};

// --- Main Component ---

export default function TransactionReceipt() {
  const [transaction, setTransaction] = createSignal<Transaction | null>(null);
  const [showInvoice, setShowInvoice] = createSignal(false);

  onMount(() => {
    const params = new URLSearchParams(window.location.search);
    const cardholderName = params.get("cardholderName");
    const cardNumber = params.get("cardNumber");
    const expiryDate = params.get("expiryDate");
    const amount = params.get("amount");
    const transactionId = params.get("transactionId");
    const timestamp = params.get("timestamp");

    if (
      cardholderName &&
      cardNumber &&
      expiryDate &&
      amount &&
      transactionId &&
      timestamp
    ) {
      setTransaction({
        cardholderName,
        cardNumber,
        expiryDate,
        cvv: "",
        amount,
        transactionId,
        status: "success",
        timestamp,
      });
    } else {
      window.location.href = "/";
    }
  });

  const formatAmount = (amount: string) => parseFloat(amount).toFixed(2);
  const formatDate = (isoString?: string) => {
    if (!isoString) return "";
    return new Date(isoString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <>
      <div class="min-h-screen bg-[#FDFDFD] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 font-sans print:hidden">
        <div class="max-w-[400px] w-full bg-white rounded-3xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.05)] p-8 border border-gray-100 text-center">
          {transaction() && (
            <>
              {/* Animation */}
              <div class="flex justify-center mb-6">
                <PaytmCheckmark />
              </div>

              {/* Title */}
              <h1 class="text-2xl font-bold text-gray-900 mb-2">
                Payment Successful!
              </h1>
              <p class="text-[13px] text-gray-500 mb-8 max-w-[280px] mx-auto leading-relaxed">
                Your transaction has been processed securely. A confirmation
                email has been sent to you.
              </p>

              {/* Grey Card Details */}
              <div class="bg-gray-50 rounded-xl p-6 mb-8 text-left">
                <div class="flex flex-col items-center mb-6">
                  <span class="text-[10px] font-bold tracking-widest text-gray-400 uppercase mb-1">
                    Total Paid
                  </span>
                  <span class="text-3xl font-bold text-gray-900 tracking-tight">
                    ${formatAmount(transaction()!.amount)}
                  </span>
                </div>

                <div class="border-t border-gray-200/60 my-4"></div>

                <div class="space-y-3">
                  <div class="flex justify-between items-center text-[13px]">
                    <span class="text-gray-500">Ref Number</span>
                    <span class="font-medium text-gray-900">
                      {transaction()?.transactionId}
                    </span>
                  </div>
                  <div class="flex justify-between items-center text-[13px]">
                    <span class="text-gray-500">Date</span>
                    <span class="font-medium text-gray-900">
                      {formatDate(transaction()?.timestamp)}
                    </span>
                  </div>
                  <div class="flex justify-between items-center text-[13px]">
                    <span class="text-gray-500">Payment Method</span>
                    <div class="flex items-center gap-1.5 font-medium text-gray-900">
                      <svg
                        class="w-4 h-4 text-gray-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <rect x="2" y="5" width="20" height="14" rx="2" />
                        <line x1="2" y1="10" x2="22" y2="10" />
                      </svg>
                      <span>
                        **** **** **** {transaction()?.cardNumber.slice(-4)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div class="space-y-4">
                <button
                  onClick={() => (window.location.href = "/")}
                  class="w-full py-3.5 px-4 rounded-full font-semibold text-white bg-[#5346E0] hover:bg-[#4338ca] shadow-[0_4px_14px_0_rgba(83,70,224,0.39)] transition-all duration-200 active:scale-[0.98]"
                >
                  Return to Dashboard
                </button>

                <button
                  onClick={() => setShowInvoice(true)}
                  class="flex items-center justify-center gap-2 w-full py-2 text-sm text-gray-500 hover:text-gray-700 transition-colors"
                >
                  <svg
                    class="w-4 h-4"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                    />
                  </svg>
                  <span class="font-medium">Download Receipt</span>
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      <Show when={showInvoice() && transaction()}>
        <ReceiptInvoice
          transaction={transaction()!}
          onClose={() => setShowInvoice(false)}
        />
      </Show>
    </>
  );
}
