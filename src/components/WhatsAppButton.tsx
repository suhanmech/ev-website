import React from 'react';
import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  productName?: string;
  message?: string;
  className?: string;
}

const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ 
  productName, 
  message = "Hi GreenVolt EV! I'm interested in your services.",
  className = "w-full bg-green-500 text-white py-3 px-6 rounded-lg hover:bg-green-600 transition-colors flex items-center justify-center space-x-2"
}) => {
  const handleClick = () => {
    let whatsappMessage = message;
    if (productName) {
      whatsappMessage = `Hi GreenVolt EV! I'm interested in the ${productName}. Please provide more details.`;
    }
    
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/919876543210?text=${encodedMessage}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <button onClick={handleClick} className={className}>
      <MessageCircle className="h-5 w-5" />
      <span className="font-semibold">Order on WhatsApp</span>
    </button>
  );
};

export default WhatsAppButton;