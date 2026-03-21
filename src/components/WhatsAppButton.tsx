import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";

// custom element fix (no TS error)
const VapiWidget = "vapi-widget" as any;

const VapiButton = () => {
  const widgetRef = useRef<HTMLElement | null>(null);
  const PUBLIC_KEY = "c708b507-1972-45a3-9002-75f15e745b58"; // hardcode for now

  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js"]'
    );

    if (!existingScript) {
      const script = document.createElement("script");
      script.src =
        "https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js";
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const openChat = () => {
    const widget = widgetRef.current || document.querySelector("vapi-widget");
    if (widget) {
      widget.setAttribute("open", "true");
    }
  };

  return (
    <div
      style={{
        position: "fixed",
        bottom: "16px",
        right: "16px",
        zIndex: 9999,
      }}
    >
      {/* Custom Button */}
      <button
        onClick={openChat}
        style={{
          backgroundColor: "#16a34a",
          color: "white",
          padding: "12px",
          borderRadius: "999px",
          boxShadow: "0 8px 20px rgba(0,0,0,0.2)",
          border: "none",
          cursor: "pointer",
        }}
      >
        <MessageCircle size={22} />
      </button>

      {/* Vapi Widget */}
      <VapiWidget
        ref={widgetRef}
        public-key={import.meta.env.VITE_VAPI_PUBLIC_KEY}
        assistant-id="7f44a8b8-a6e8-4f39-9565-49dc412d2fbf"
        mode="chat"
        size="compact"
        theme="light"
        show-transcript={false}
        style={{
          maxWidth: "calc(100vw - 16px)",
        }}
      />
    </div>
  );
};

export default VapiButton;
