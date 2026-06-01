export function processCommand(command: string): {
  action: string;
  url?: string;
  isBrowserAction: boolean;
} {
  const lowerCmd = command.toLowerCase().trim();

  // Helper to check for keywords in Hindi/Roman Hindi
  const includesAny = (keywords: string[]) => keywords.some(k => lowerCmd.includes(k));

  // --- YouTube Patterns ---
  // Keywords: play, chalao, bajao, youtube
  if (includesAny(['youtube', 'chalao', 'gaana bajao', 'play video'])) {
    // Extract query: "play [query] on youtube" or "youtube pe [query] chalao"
    let query = "";
    const ytPlayPatterns = [
      /play\s+(.+?)\s+on\s+youtube/i,
      /youtube\s+pe\s+(.+?)\s+chalao/i,
      /youtube\s+pe\s+(.+?)\s+bajao/i,
      /play\s+(.+?)\s+youtube/i,
      /youtube\s+open\s+karo/i,
      /open\s+youtube/i,
    ];

    for (const pattern of ytPlayPatterns) {
      const match = lowerCmd.match(pattern);
      if (match && match[1]) {
        query = match[1].trim();
        break;
      }
    }

    if (query || lowerCmd.includes('youtube')) {
      const searchUrl = query 
        ? `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`
        : `https://www.youtube.com`;
      
      return {
        action: query ? `Theek hai, your favorite ${query} chala rahi hoon YouTube pe.` : "Faltu baate band, YouTube khul raha hai.",
        url: searchUrl,
        isBrowserAction: true,
      };
    }
  }

  // --- Search/Open General ---
  // Keywords: open, khol, kholo, search
  if (includesAny(['open', 'kholo', 'khol', 'chalao', 'search for'])) {
    const openPatterns = [
      /open\s+(.+)/i,
      /(.+?)\s+kholo/i,
      /(.+?)\s+khol\s+de/i,
      /search\s+for\s+(.+)/i,
    ];

    for (const pattern of openPatterns) {
      const match = lowerCmd.match(pattern);
      if (match && match[1]) {
        let website = match[1].trim();
        // If it looks like a general search rather than a URL
        if (website.split(/\s+/).length > 2 || includesAny(['google', 'search'])) {
          return {
            action: `Zada mehnat mat karwa, search kar rahi hoon: ${website}`,
            url: `https://www.google.com/search?q=${encodeURIComponent(website)}`,
            isBrowserAction: true,
          };
        }

        let urlPart = website.replace(/\s+/g, "");
        if (!urlPart.includes(".")) urlPart += ".com";
        return {
          action: `Theek hai, ${website} khol rahi hoon. Khush?`,
          url: `https://www.${urlPart}`,
          isBrowserAction: true,
        };
      }
    }
  }

  // --- WhatsApp Patterns ---
  if (includesAny(['whatsapp', 'message'])) {
    const waMatch = lowerCmd.match(/(?:send\s+)?whatsapp\s+(?:message\s+)?to\s+([\d\+\s]+)(?:\s+saying\s+)?(.*)/i);
    if (waMatch) {
      const number = waMatch[1].replace(/\s+/g, "");
      const message = encodeURIComponent(waMatch[2]?.trim() || "Hello");
      return {
        action: `WhatsApp message ready. Reply mile toh bata dena.`,
        url: `https://web.whatsapp.com/send?phone=${number}&text=${message}`,
        isBrowserAction: true,
      };
    }
  }

  return { action: "", isBrowserAction: false };
}
