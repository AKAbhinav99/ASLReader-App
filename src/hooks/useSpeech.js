import { useEffect, useRef } from 'react';

export const useSpeech = () => {
  const lastSpoken = useRef('');
  const timeoutRef = useRef(null);

  const speak = (text) => {
    if (!text || text === lastSpoken.current) return;
    
    // Prevent spamming
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    timeoutRef.current = setTimeout(() => {
      // Create speech
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.1;
      
      // Stop current speech and speak new
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(utterance);
      
      lastSpoken.current = text;
      
      // Reset last spoken after 2 seconds to allow repeating if needed later
      setTimeout(() => {
        if (lastSpoken.current === text) {
          lastSpoken.current = '';
        }
      }, 2000);
      
    }, 500); // 500ms debounce
  };

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      window.speechSynthesis.cancel();
    };
  }, []);

  return { speak };
};
