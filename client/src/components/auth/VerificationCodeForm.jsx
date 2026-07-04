import { useState } from "react";

export default function VerificationCodeForm({ onConfirm, isWorking }) {
  const [code, setCode] = useState("");

  function updateCode(event) {
    const digitsOnly = event.target.value.replace(/\D/g, "").slice(0, 6);
    setCode(digitsOnly);
  }

  function handleSubmit(event) {
    event.preventDefault();
    onConfirm(code);
  }

  return (
    <form onSubmit={handleSubmit}>
      <label className="block text-left">
        <span className="mb-2 block text-sm font-bold">Six-digit code</span>
        <input
          type="text"
          value={code}
          onChange={updateCode}
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="\d{6}"
          maxLength="6"
          placeholder="000000"
          className="form-input text-center font-mono text-3xl font-bold tracking-[0.45em]"
          aria-describedby="code-help"
          required
          autoFocus
        />
      </label>
      <p id="code-help" className="mt-2 text-left text-xs text-ink-600">
        The code expires after 10 minutes.
      </p>
      <button
        type="submit"
        disabled={code.length !== 6 || isWorking}
        className="mt-6 w-full rounded-full bg-ink-950 px-5 py-3.5 text-sm font-extrabold text-white hover:bg-violet-500 disabled:cursor-not-allowed disabled:opacity-50"
      >
        {isWorking ? "Checking code…" : "Verify email"}
      </button>
    </form>
  );
}
