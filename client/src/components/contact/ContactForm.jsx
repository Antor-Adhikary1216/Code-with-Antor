import { useState } from "react";
import useForm from "../../hooks/useForm";
import { api } from "../../utils/api";
import StatusMessage from "../common/StatusMessage";

const emptyForm = { name: "", email: "", subject: "", message: "" };

export default function ContactForm() {
  const { values: formValues, updateField, resetForm } = useForm(emptyForm);
  const [status, setStatus] = useState({
    type: "",
    message: "",
    isSubmitting: false,
  });

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus({ type: "", message: "", isSubmitting: true });

    try {
      const response = await api.sendContactMessage(formValues);
      resetForm();
      setStatus({
        type: "success",
        message: response.message,
        isSubmitting: false,
      });
    } catch (error) {
      setStatus({
        type: "error",
        message: error.message,
        isSubmitting: false,
      });
    }
  }

  return (
    <form className="space-y-5" onSubmit={handleSubmit}>
      <StatusMessage type={status.type || "info"}>
        {status.message}
      </StatusMessage>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField
          label="Your name"
          name="name"
          value={formValues.name}
          onChange={updateField}
        />
        <FormField
          label="Email address"
          name="email"
          type="email"
          value={formValues.email}
          onChange={updateField}
        />
      </div>
      <FormField
        label="Subject"
        name="subject"
        value={formValues.subject}
        onChange={updateField}
      />
      <label className="block">
        <span className="mb-2 block text-sm font-bold">Project details</span>
        <textarea
          name="message"
          value={formValues.message}
          onChange={updateField}
          rows="6"
          minLength="20"
          maxLength="2000"
          required
          className="form-input resize-y"
        />
      </label>
      <button
        type="submit"
        disabled={status.isSubmitting}
        className="rounded-full bg-ink-950 px-7 py-4 text-sm font-extrabold text-white hover:bg-violet-500 disabled:cursor-wait disabled:opacity-60"
      >
        {status.isSubmitting ? "Sending…" : "Send message"}
      </button>
    </form>
  );
}

function FormField({ label, name, type = "text", value, onChange }) {
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-bold">{label}</span>
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        maxLength="120"
        required
        className="form-input"
      />
    </label>
  );
}
