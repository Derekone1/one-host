"use client";

type Props = {
  open: boolean;
  onClose: () => void;
  plan: string;
  price: string;
};

export default function PaymentModal({
  open,
  onClose,
  plan,
  price,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
      <div className="bg-[#111827] w-full max-w-lg rounded-2xl border border-green-500 p-8">

        <h2 className="text-3xl font-bold text-white mb-2">
          Finalizar compra
        </h2>

        <p className="text-gray-400 mb-6">
          {plan} - {price}/mes
        </p>

        <div className="space-y-4">

          <button className="w-full border border-green-500 rounded-xl p-4 hover:bg-green-500/10 text-left">
            💳 Tarjeta (Visa / Mastercard)
          </button>

          <button className="w-full border border-blue-500 rounded-xl p-4 hover:bg-blue-500/10 text-left">
            🅿️ PayPal
          </button>

          <button className="w-full border border-yellow-500 rounded-xl p-4 hover:bg-yellow-500/10 text-left">
            ₿ Criptomonedas
          </button>

        </div>

        <button
          onClick={onClose}
          className="mt-8 w-full bg-red-500 hover:bg-red-600 rounded-xl py-3 font-bold"
        >
          Cancelar
        </button>

      </div>
    </div>
  );
}