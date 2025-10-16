import { MessageCircle } from "lucide-react";

const FloatingWhatsApp = () => {
  const handleClick = () => {
    // Replace with actual WhatsApp number
    window.open("https://wa.me/27123456789?text=Hi, I'd like to know more about your security services", "_blank");
  };

  return (
    <button
      onClick={handleClick}
      className="fixed bottom-6 right-6 z-50 gradient-accent text-accent-foreground p-4 rounded-full shadow-glow hover:scale-110 transition-smooth animate-bounce"
      aria-label="Contact us on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
    </button>
  );
};

export default FloatingWhatsApp;
