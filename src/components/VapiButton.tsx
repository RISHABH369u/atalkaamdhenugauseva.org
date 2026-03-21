import { useEffect, useRef, useState } from "react";
import { Bot, X } from "lucide-react";

// Custom element type fix
const VapiWidget = "vapi-widget" as any;

const VapiButton = () => {
  const widgetRef = useRef<HTMLElement | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js"]'
    );

    if (!existingScript) {
      const script = document.createElement("script");
      script.src =
        "https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js";
      script.async = true;
      script.onload = () => setIsLoaded(true);
      document.body.appendChild(script);
    } else {
      setIsLoaded(true);
    }
  }, []);

  const toggleChat = () => {
    const widget = widgetRef.current || document.querySelector("vapi-widget");
    if (isOpen) {
      widget?.setAttribute("open", "false");
      setIsOpen(false);
    } else {
      widget?.setAttribute("open", "true");
      setIsOpen(true);
    }
  };

  return (
    <>
      {/* VAPI Widget (hidden, controlled by button) */}
      <div style={{ position: "fixed", bottom: "100px", right: "16px", zIndex: 9998 }}>
        <VapiWidget
          ref={widgetRef}
          public-key={import.meta.env.VITE_VAPI_PUBLIC_KEY}
          assistant-id="7f44a8b8-a6e8-4f39-9565-49dc412d2fbf"
          mode="chat"
          size="compact"
          theme="light"
          show-transcript={false}
          style={{ maxWidth: "calc(100vw - 32px)" }}
        />
      </div>

      {/* Awesome AI Button — positioned ABOVE WhatsApp button */}
      <div
        style={{
          position: "fixed",
          bottom: "88px", // above WhatsApp button (which is at 24px)
          right: "16px",
          zIndex: 9999,
        }}
      >
        <button
          onClick={toggleChat}
          title="AI Assistant — Gaumata Seva"
          style={{
            width: "52px",
            height: "52px",
            borderRadius: "999px",
            border: "2px solid rgba(255,165,0,0.4)",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            background: "linear-gradient(135deg, #ff8c00 0%, #e65c00 100%)",
            boxShadow: "0 4px 20px rgba(230,92,0,0.5), 0 0 0 0 rgba(255,140,0,0.4)",
            animation: isOpen ? "none" : "aiPulse 2.5s infinite",
            transition: "transform 0.2s ease, box-shadow 0.2s ease",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.12)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
          }}
        >
          {isOpen ? (
            <X size={22} color="white" />
          ) : (
            <Bot size={22} color="white" />
          )}
        </button>

        {/* Tooltip */}
        {!isOpen && (
          <div
            style={{
              position: "absolute",
              right: "60px",
              top: "50%",
              transform: "translateY(-50%)",
              background: "rgba(0,0,0,0.8)",
              color: "white",
              padding: "6px 12px",
              borderRadius: "8px",
              fontSize: "12px",
              fontWeight: "600",
              whiteSpace: "nowrap",
              pointerEvents: "none",
              opacity: 0,
              transition: "opacity 0.2s",
            }}
            className="ai-tooltip"
          >
            AI सहायक 🤖
          </div>
        )}
      </div>

      {/* CSS for pulse animation */}
      <style>{`
        @keyframes aiPulse {
          0% { box-shadow: 0 4px 20px rgba(230,92,0,0.5), 0 0 0 0 rgba(255,140,0,0.5); }
          70% { box-shadow: 0 4px 20px rgba(230,92,0,0.3), 0 0 0 14px rgba(255,140,0,0); }
          100% { box-shadow: 0 4px 20px rgba(230,92,0,0.5), 0 0 0 0 rgba(255,140,0,0); }
        }
        button:hover .ai-tooltip { opacity: 1 !important; }
      `}</style>
    </>
  );
};

export default VapiButton;