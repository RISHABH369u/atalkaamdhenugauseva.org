import { useEffect } from "react";

const VapiWidget = "vapi-widget" as any;

const VapiButton = () => {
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

  return (
    <>
      {/* Vapi Widget — default button, chat panel bottom-right */}
      <VapiWidget
        public-key={import.meta.env.VITE_VAPI_PUBLIC_KEY}
        assistant-id="7f44a8b8-a6e8-4f39-9565-49dc412d2fbf"
        mode="chat"
        size="compact"
        theme="light"
        show-transcript="false"
        style={{
          position: "fixed",
          bottom: "80px",   // WhatsApp button ke upar
          right: "16px",
          zIndex: 9997,
          // Mobile mein chat panel chota karo
          maxWidth: "min(360px, calc(100vw - 24px))",
          maxHeight: "min(500px, calc(100vh - 160px))",
        }}
      />

      {/* Mobile fix for Vapi chat panel */}
      <style>{`
        vapi-widget {
          --vapi-chat-width: min(340px, calc(100vw - 24px)) !important;
          --vapi-chat-height: min(480px, calc(100vh - 160px)) !important;
        }

        @media (max-width: 480px) {
          vapi-widget {
            position: fixed !important;
            bottom: 80px !important;
            right: 8px !important;
            left: 8px !important;
            width: calc(100vw - 16px) !important;
            max-width: calc(100vw - 16px) !important;
          }
        }
      `}</style>
    </>
  );
};

export default VapiButton;