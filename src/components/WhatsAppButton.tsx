import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";

declare global {
  namespace JSX {
    interface IntrinsicElements {
      "vapi-widget": React.DetailedHTMLProps<
        React.HTMLAttributes<HTMLElement>,
        HTMLElement
      > & {
        "public-key"?: string;
        "assistant-id"?: string;
        mode?: "chat" | "voice";
        theme?: "light" | "dark";
        size?: "tiny" | "compact" | "full";
        position?: "bottom-right" | "bottom-left" | "top-right" | "top-left";
        radius?: "none" | "small" | "medium" | "large";
        "base-color"?: string;
        "accent-color"?: string;
        "button-base-color"?: string;
        "button-accent-color"?: string;
        "main-label"?: string;
        "empty-chat-message"?: string;
        "show-transcript"?: boolean | "true" | "false";
      };
    }
  }
}

const VapiButton = () => {
  const widgetRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const existingScript = document.querySelector(
      'script[src="https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js"]'
    );

    if (!existingScript) {
      const script = document.createElement("script");
      script.src =
        "https://unpkg.com/@vapi-ai/client-sdk-react/dist/embed/widget.umd.js";
      script.async = true;
      script.type = "text/javascript";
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
    <div className="fixed bottom-6 right-6 z-50">
      <button
        onClick={openChat}
        className="bg-secondary text-secondary-foreground p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
        aria-label="Open AI assistant"
      >
        <MessageCircle className="h-6 w-6" />
      </button>

      <vapi-widget
        ref={widgetRef as any}
        public-key={import.meta.env.VITE_VAPI_PUBLIC_KEY}
        assistant-id="7f44a8b8-a6e8-4f39-9565-49dc412d2fbf"
        mode="chat"
        size="full"
        theme="light"
        position="bottom-right"
        radius="large"
        base-color="#ffffff"
        accent-color="#16a34a"
        button-base-color="#16a34a"
        button-accent-color="#ffffff"
        main-label="Chat with us"
        empty-chat-message="Hi! How can I help you today?"
        show-transcript="false"
      ></vapi-widget>
    </div>
  );
};

export default VapiButton;