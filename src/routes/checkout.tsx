import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { useCart } from "@/store/cart";
import { taka } from "@/lib/format";
import { AlertCircle, Check, Phone, Tag, Trash2, Minus, Plus, Truck, X, Loader2, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/checkout")({ component: CheckoutPage });

type Area = "inside" | "outside";
type Pay = "cod" | "bkash" | "nagad" | "card";

function CheckoutPage() {
  const { items, subtotal, setQty, remove, clear } = useCart();
  const [area, setArea] = useState<Area>("inside");
  const [pay, setPay] = useState<Pay>("cod");
  const [coupon, setCoupon] = useState("");
  const [card, setCard] = useState({ number: "", name: "", exp: "", cvc: "" });
  const [mobilePay, setMobilePay] = useState({ sender: "", trxId: "" });
  const [bkashPaid, setBkashPaid] = useState(false);
  const [bkashOpen, setBkashOpen] = useState(false);
  const [nagadPaid, setNagadPaid] = useState(false);
  const [nagadOpen, setNagadOpen] = useState(false);
  const [paymentError, setPaymentError] = useState("");
  const [placed, setPlaced] = useState(false);
  const [orderNo, setOrderNo] = useState("");
  const [finalTotal, setFinalTotal] = useState(0);

  const sub = subtotal();
  const shipping = area === "inside" ? 70 : 120;
  const total = sub + shipping;

  const cardReady = useMemo(() => {
    if (pay !== "card") return true;
    return (
      card.number.replace(/\s/g, "").length >= 12 &&
      Boolean(card.name.trim()) &&
      /^\d{2}\/\d{2}$/.test(card.exp) &&
      card.cvc.length >= 3
    );
  }, [pay, card]);

  const mobilePayReady = useMemo(() => {
    if (pay === "bkash") return bkashPaid;
    if (pay === "nagad") return nagadPaid;
    return true;
  }, [pay, bkashPaid, nagadPaid]);

  const paymentReady = cardReady && mobilePayReady;

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPaymentError("");
    if (!paymentReady) {
      setPaymentError(
        pay === "card"
          ? "Please enter valid card information before confirming your order."
          : pay === "bkash"
          ? "Please complete the bKash payment before confirming your order."
          : pay === "nagad"
          ? "Please complete the Nagad payment before confirming your order."
          : "Please complete the payment before confirming your order.",
      );
      return;
    }
    const no =
      "ORD-" +
      Math.floor(10000000 + Math.random() * 89999999) +
      "-" +
      Math.floor(100 + Math.random() * 899);
    setOrderNo(no);
    setFinalTotal(total);
    setPlaced(true);
    clear();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (placed) {
    return (
      <div className="container-px mx-auto max-w-2xl py-16 lg:py-24 text-center">
        <div className="mx-auto h-20 w-20 rounded-full bg-emerald-100 text-emerald-600 grid place-items-center">
          <Check className="h-10 w-10" strokeWidth={3} />
        </div>
        <h1 className="font-display text-3xl lg:text-4xl font-bold mt-6">
          Order placed successfully! 🎉
        </h1>
        <p className="text-muted-foreground mt-2">
          Your order has been received. We will contact you shortly.
        </p>
        <p className="mt-4 font-semibold">
          Order No: <span className="text-brand">{orderNo}</span>
        </p>
        <p className="text-lg">
          Total: <span className="font-bold">{taka(finalTotal)}</span>
        </p>

        <div className="mt-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6">
          <p className="text-sm font-medium mb-2">For any question, call us</p>
          <a
            href="tel:+8801337018777"
            className="inline-flex items-center gap-2 text-emerald-700 font-bold text-lg"
          >
            <Phone className="h-5 w-5" /> +880 1337-018777
          </a>
        </div>

        <div className="mt-8 flex gap-3 justify-center flex-wrap">
          <Link to="/shop" className="bg-brand text-white px-7 py-3 rounded-full font-medium">
            Continue shopping
          </Link>
          <Link to="/" className="border-2 px-7 py-3 rounded-full font-medium">
            Back to home
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="container-px mx-auto max-w-2xl py-20 text-center">
        <h1 className="font-display text-3xl font-bold">Your cart is empty</h1>
        <p className="text-muted-foreground mt-2">Add a product before checking out.</p>
        <Link
          to="/shop"
          className="mt-6 inline-block bg-brand text-white px-7 py-3 rounded-full font-medium"
        >
          Browse shop
        </Link>
      </div>
    );
  }

  return (
    <div className="container-px mx-auto max-w-[1200px] py-10 lg:py-14">
      <h1 className="font-display text-3xl lg:text-4xl font-bold text-center mb-2">Checkout</h1>
      <p className="text-center text-sm text-muted-foreground mb-8">
        Please fill in your details and click{" "}
        <span className="font-semibold text-brand">Place Order</span> to confirm.
      </p>

      <form onSubmit={onSubmit} className="grid lg:grid-cols-5 gap-6">
        <div className="lg:col-span-3 space-y-6">
          <div className="rounded-2xl border bg-white p-6 lg:p-7 space-y-5">
            <h2 className="font-display text-xl font-bold">Shipping Information</h2>
            <Field label="Full name *" placeholder="Your full name" name="name" />
            <Field label="Phone number *" placeholder="01XXXXXXXXX" type="tel" name="phone" />
            <Field
              label="Full address *"
              placeholder="House, road, area, city"
              name="address"
              textarea
            />

            <div>
              <p className="text-sm font-semibold mb-2">Select delivery area *</p>
              <div className="grid sm:grid-cols-2 gap-3">
                <AreaCard
                  active={area === "inside"}
                  onClick={() => setArea("inside")}
                  label="Inside Dhaka"
                  price={70}
                />
                <AreaCard
                  active={area === "outside"}
                  onClick={() => setArea("outside")}
                  label="Outside Dhaka"
                  price={120}
                />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-white p-6 lg:p-7 space-y-4">
            <h2 className="font-display text-xl font-bold">Payment Method</h2>
            <div className="grid sm:grid-cols-2 gap-3">
              <PayCard
                active={pay === "cod"}
                onClick={() => {
                  setPay("cod");
                  setPaymentError("");
                }}
                label="Cash on Delivery"
                hint="Pay when you receive"
              />
              <PayCard
                active={pay === "bkash"}
                onClick={() => {
                  setPay("bkash");
                  setPaymentError("");
                }}
                label="bKash"
                hint="Mobile payment"
              />
              <PayCard
                active={pay === "nagad"}
                onClick={() => {
                  setPay("nagad");
                  setPaymentError("");
                }}
                label="Nagad"
                hint="Mobile payment"
              />
              <PayCard
                active={pay === "card"}
                onClick={() => {
                  setPay("card");
                  setPaymentError("");
                }}
                label="Credit / Debit Card"
                hint="VISA · Mastercard · AMEX"
              />
            </div>

            {pay === "card" && (
              <div className="mt-2 rounded-xl border-2 border-dashed p-5 grid sm:grid-cols-2 gap-4 animate-fade-in">
                <label className="block sm:col-span-2">
                  <span className="text-xs font-semibold text-muted-foreground">Card number</span>
                  <input
                    required
                    value={card.number}
                    onChange={(e) => setCard({ ...card, number: e.target.value })}
                    placeholder="1234 5678 9012 3456"
                    className="mt-1 w-full h-11 px-4 rounded-lg border bg-white"
                  />
                </label>
                <label className="block sm:col-span-2">
                  <span className="text-xs font-semibold text-muted-foreground">Name on card</span>
                  <input
                    required
                    value={card.name}
                    onChange={(e) => setCard({ ...card, name: e.target.value })}
                    className="mt-1 w-full h-11 px-4 rounded-lg border bg-white"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-muted-foreground">
                    Expiry (MM/YY)
                  </span>
                  <input
                    required
                    value={card.exp}
                    onChange={(e) => setCard({ ...card, exp: e.target.value })}
                    placeholder="08/28"
                    className="mt-1 w-full h-11 px-4 rounded-lg border bg-white"
                  />
                </label>
                <label className="block">
                  <span className="text-xs font-semibold text-muted-foreground">CVC</span>
                  <input
                    required
                    value={card.cvc}
                    onChange={(e) => setCard({ ...card, cvc: e.target.value })}
                    placeholder="123"
                    className="mt-1 w-full h-11 px-4 rounded-lg border bg-white"
                  />
                </label>
              </div>
            )}

            {pay === "bkash" && (
              <div className="animate-fade-in">
                {bkashPaid ? (
                  <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3">
                    <div className="h-9 w-9 rounded-full bg-emerald-500 text-white grid place-items-center shrink-0">
                      <Check className="h-5 w-5" strokeWidth={3} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-emerald-900">bKash payment successful</p>
                      <p className="text-xs text-emerald-700 mt-0.5">
                        Trx ID: <span className="font-mono font-semibold">{mobilePay.trxId}</span> · From {mobilePay.sender}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setBkashPaid(false);
                        setMobilePay({ sender: "", trxId: "" });
                      }}
                      className="text-xs text-emerald-700 underline"
                    >
                      Change
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setBkashOpen(true)}
                    className="w-full rounded-xl bg-[#E2136E] hover:bg-[#c51063] text-white px-5 py-4 font-bold text-base flex items-center justify-center gap-3 shadow-soft transition-colors"
                  >
                    <span className="bg-white text-[#E2136E] px-2 py-0.5 rounded text-xs font-extrabold tracking-wider">bKash</span>
                    Pay {taka(total)} with bKash
                  </button>
                )}
              </div>
            )}

            {pay === "nagad" && (
              <div className="animate-fade-in">
                {nagadPaid ? (
                  <div className="rounded-xl border-2 border-emerald-200 bg-emerald-50 p-4 flex items-start gap-3">
                    <div className="h-9 w-9 rounded-full bg-emerald-500 text-white grid place-items-center shrink-0">
                      <Check className="h-5 w-5" strokeWidth={3} />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-emerald-900">Nagad payment successful</p>
                      <p className="text-xs text-emerald-700 mt-0.5">
                        Trx ID: <span className="font-mono font-semibold">{mobilePay.trxId}</span> · From {mobilePay.sender}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setNagadPaid(false);
                        setMobilePay({ sender: "", trxId: "" });
                      }}
                      className="text-xs text-emerald-700 underline"
                    >
                      Change
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setNagadOpen(true)}
                    className="w-full rounded-xl bg-[#EC1C24] hover:bg-[#c8161d] text-white px-5 py-4 font-bold text-base flex items-center justify-center gap-3 shadow-soft transition-colors"
                  >
                    <span className="bg-white text-[#EC1C24] px-2 py-0.5 rounded text-xs font-extrabold tracking-wider">Nagad</span>
                    Pay {taka(total)} with Nagad
                  </button>
                )}
              </div>
            )}

            {paymentError && (
              <div className="flex items-start gap-2 rounded-xl border border-brand/30 bg-brand/5 p-3 text-sm text-brand">
                <AlertCircle className="h-4 w-4 mt-0.5 shrink-0" />
                <span>{paymentError}</span>
              </div>
            )}
          </div>
        </div>

        <aside className="lg:col-span-2">
          <div className="rounded-2xl border bg-white overflow-hidden sticky top-24">
            <div className="bg-brand text-white px-6 py-4">
              <h2 className="font-display text-lg font-bold">Order Summary</h2>
            </div>
            <div className="p-6 space-y-4">
              <div className="divide-y">
                {items.map((it) => (
                  <div
                    key={it.id + (it.size ?? "")}
                    className="flex items-start gap-3 py-3 first:pt-0"
                  >
                    <img
                      src={it.image}
                      alt=""
                      className="h-16 w-16 rounded-lg object-cover bg-secondary shrink-0"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-sm line-clamp-1">{it.name}</p>
                      <p className="text-xs text-muted-foreground">Size {it.size}</p>
                      <div className="flex items-center gap-2 mt-1.5">
                        <button
                          type="button"
                          onClick={() => setQty(it.id, Math.max(1, it.qty - 1), it.size)}
                          className="h-7 w-7 rounded-md border grid place-items-center hover:bg-secondary"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm font-semibold w-5 text-center">{it.qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(it.id, it.qty + 1, it.size)}
                          className="h-7 w-7 rounded-md border grid place-items-center hover:bg-secondary"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                        <button
                          type="button"
                          onClick={() => remove(it.id, it.size)}
                          className="ml-auto text-brand hover:bg-brand/10 h-7 w-7 rounded-md grid place-items-center"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    <p className="font-semibold text-sm whitespace-nowrap">
                      {taka(it.price * it.qty)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <Tag className="h-4 w-4 text-brand" />
                <input
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupon code"
                  className="flex-1 h-10 px-3 rounded-lg border bg-white text-sm"
                />
                <button
                  type="button"
                  className="bg-foreground text-white px-4 h-10 rounded-lg text-sm font-medium"
                >
                  Apply
                </button>
              </div>

              <div className="space-y-2 text-sm border-t pt-4">
                <Row label="Subtotal" value={taka(sub)} />
                <Row
                  label={
                    <span className="inline-flex items-center gap-1">
                      <Truck className="h-4 w-4" />
                      Delivery charge
                    </span>
                  }
                  value={taka(shipping)}
                />
                <div className="flex justify-between pt-3 border-t font-display text-lg font-bold">
                  <span>Total</span>
                  <span className="text-brand">{taka(total)}</span>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-brand hover:opacity-90 text-white py-4 rounded-full font-bold text-base transition-opacity shadow-soft"
              >
                Place Order
              </button>
              <p className="text-xs text-center text-muted-foreground">
                By placing your order, you agree to our terms & conditions.
              </p>
            </div>
          </div>
        </aside>
      </form>
      {bkashOpen && (
        <MobilePayModal
          brand="bkash"
          amount={total}
          onClose={() => setBkashOpen(false)}
          onSuccess={(sender, trxId) => {
            setMobilePay({ sender, trxId });
            setBkashPaid(true);
            setBkashOpen(false);
            setPaymentError("");
          }}
        />
      )}
      {nagadOpen && (
        <MobilePayModal
          brand="nagad"
          amount={total}
          onClose={() => setNagadOpen(false)}
          onSuccess={(sender, trxId) => {
            setMobilePay({ sender, trxId });
            setNagadPaid(true);
            setNagadOpen(false);
            setPaymentError("");
          }}
        />
      )}
    </div>
  );
}

function MobilePayModal({
  brand,
  amount,
  onClose,
  onSuccess,
}: {
  brand: "bkash" | "nagad";
  amount: number;
  onClose: () => void;
  onSuccess: (sender: string, trxId: string) => void;
}) {
  const cfg =
    brand === "bkash"
      ? { name: "bKash", color: "#E2136E", colorHover: "#c51063", tint: "bg-pink-50/40" }
      : { name: "Nagad", color: "#EC1C24", colorHover: "#c8161d", tint: "bg-red-50/40" };
  const [step, setStep] = useState<"number" | "otp" | "pin" | "processing">("number");
  const [number, setNumber] = useState("");
  const [otp, setOtp] = useState("");
  const [pin, setPin] = useState("");
  const [err, setErr] = useState("");

  const next = () => {
    setErr("");
    if (step === "number") {
      if (!/^01\d{9}$/.test(number)) return setErr(`Enter a valid 11-digit ${cfg.name} number.`);
      setStep("otp");
    } else if (step === "otp") {
      if (otp.length < 6) return setErr(`Enter the 6-digit OTP sent to your ${cfg.name} number.`);
      setStep("pin");
    } else if (step === "pin") {
      if (pin.length < 5) return setErr(`Enter your ${cfg.name} PIN.`);
      setStep("processing");
      setTimeout(() => {
        const trxId = Array.from({ length: 10 }, () =>
          "ABCDEFGHJKMNPQRSTUVWXYZ23456789".charAt(Math.floor(Math.random() * 31)),
        ).join("");
        onSuccess(number, trxId);
      }, 1400);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm grid place-items-center p-4 animate-fade-in">
      <div className="w-full max-w-md bg-white rounded-2xl overflow-hidden shadow-2xl">
        <div className="text-white px-5 py-4 flex items-center justify-between" style={{ backgroundColor: cfg.color }}>
          <div className="flex items-center gap-2">
            <span className="bg-white px-2 py-0.5 rounded text-xs font-extrabold tracking-wider" style={{ color: cfg.color }}>{cfg.name}</span>
            <span className="font-semibold">Payment</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className={`px-6 pt-5 pb-3 border-b ${cfg.tint}`}>
          <p className="text-xs text-muted-foreground">Merchant</p>
          <p className="font-bold text-foreground">FlexWalk</p>
          <p className="text-xs text-muted-foreground mt-2">Amount</p>
          <p className="font-display text-2xl font-bold" style={{ color: cfg.color }}>{taka(amount)}</p>
        </div>

        <div className="p-6 space-y-4">
          {step === "number" && (
            <>
              <label className="block">
                <span className="text-sm font-semibold">Your {cfg.name} account number</span>
                <input
                  autoFocus
                  inputMode="tel"
                  maxLength={11}
                  value={number}
                  onChange={(e) => setNumber(e.target.value.replace(/\D/g, ""))}
                  placeholder="01XXXXXXXXX"
                  className="mt-1.5 w-full h-12 px-4 rounded-lg border-2 focus:outline-none text-lg tracking-wide"
                  style={{ borderColor: number ? cfg.color : undefined }}
                />
              </label>
              <p className="text-[11px] text-muted-foreground flex items-start gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5 mt-0.5 shrink-0 text-emerald-600" />
                Your {cfg.name} account details are never stored. Demo flow — no real charge.
              </p>
            </>
          )}

          {step === "otp" && (
            <>
              <p className="text-sm text-muted-foreground">
                A verification code has been sent to <span className="font-semibold text-foreground">{number}</span>.
              </p>
              <label className="block">
                <span className="text-sm font-semibold">Enter 6-digit OTP</span>
                <input
                  autoFocus
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, ""))}
                  placeholder="••••••"
                  className="mt-1.5 w-full h-12 px-4 rounded-lg border-2 focus:outline-none text-center text-2xl tracking-[0.5em] font-bold"
                />
              </label>
            </>
          )}

          {step === "pin" && (
            <>
              <p className="text-sm text-muted-foreground">Enter your {cfg.name} PIN to confirm payment.</p>
              <label className="block">
                <span className="text-sm font-semibold">{cfg.name} PIN</span>
                <input
                  autoFocus
                  type="password"
                  inputMode="numeric"
                  maxLength={5}
                  value={pin}
                  onChange={(e) => setPin(e.target.value.replace(/\D/g, ""))}
                  placeholder="•••••"
                  className="mt-1.5 w-full h-12 px-4 rounded-lg border-2 focus:outline-none text-center text-2xl tracking-[0.5em] font-bold"
                />
              </label>
            </>
          )}

          {step === "processing" && (
            <div className="py-6 text-center">
              <Loader2 className="h-10 w-10 animate-spin mx-auto" style={{ color: cfg.color }} />
              <p className="mt-3 text-sm text-muted-foreground">Confirming your payment…</p>
            </div>
          )}

          {err && (
            <p className="text-xs flex items-center gap-1.5" style={{ color: cfg.color }}>
              <AlertCircle className="h-3.5 w-3.5" /> {err}
            </p>
          )}

          {step !== "processing" && (
            <button
              type="button"
              onClick={next}
              className="w-full text-white py-3 rounded-lg font-bold transition-colors"
              style={{ backgroundColor: cfg.color }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = cfg.colorHover)}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = cfg.color)}
            >
              {step === "pin" ? "Confirm Payment" : "Proceed"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({
  label,
  type = "text",
  placeholder,
  name,
  textarea,
}: {
  label: string;
  type?: string;
  placeholder?: string;
  name: string;
  textarea?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-sm font-semibold">{label}</span>
      {textarea ? (
        <textarea
          required
          name={name}
          placeholder={placeholder}
          rows={2}
          className="mt-1.5 w-full px-4 py-2.5 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand"
        />
      ) : (
        <input
          required
          type={type}
          name={name}
          placeholder={placeholder}
          className="mt-1.5 w-full h-11 px-4 rounded-lg border bg-white focus:outline-none focus:ring-2 focus:ring-brand/20 focus:border-brand"
        />
      )}
    </label>
  );
}

function AreaCard({
  active,
  onClick,
  label,
  price,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  price: number;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center justify-between p-4 rounded-xl border-2 text-left transition-all ${active ? "border-brand bg-brand/5" : "border-border hover:border-foreground/30"}`}
    >
      <div className="flex items-center gap-3">
        <span
          className={`h-5 w-5 rounded-full border-2 grid place-items-center ${active ? "border-brand" : "border-muted-foreground"}`}
        >
          {active && <span className="h-2.5 w-2.5 rounded-full bg-brand" />}
        </span>
        <span className="font-semibold text-sm">{label}</span>
      </div>
      <span className="font-bold text-brand">{taka(price)}</span>
    </button>
  );
}

function PayCard({
  active,
  onClick,
  label,
  hint,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
  hint: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`p-4 rounded-xl border-2 text-left transition-all ${active ? "border-brand bg-brand/5" : "border-border hover:border-foreground/30"}`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`h-5 w-5 rounded-full border-2 grid place-items-center ${active ? "border-brand" : "border-muted-foreground"}`}
        >
          {active && <span className="h-2.5 w-2.5 rounded-full bg-brand" />}
        </span>
        <span className="font-semibold text-sm">{label}</span>
      </div>
      <p className="text-xs text-muted-foreground mt-1 ml-7">{hint}</p>
    </button>
  );
}

function Row({ label, value }: { label: React.ReactNode; value: string }) {
  return (
    <div className="flex justify-between text-muted-foreground">
      <span>{label}</span>
      <span className="font-semibold text-foreground">{value}</span>
    </div>
  );
}
