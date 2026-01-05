import { BitLabsConfig, Offer } from "../types";
import { auth } from "./authService";

/**
 * SERVICE FRAMEWORK FOR BITLABS INTEGRATION
 * This service manages the connection between Big Bucks and the BitLabs Offer Wall.
 */

export class BitLabsService {
  private config: BitLabsConfig;

  constructor(config: BitLabsConfig) {
    this.config = config;
  }

  /**
   * Generates the URL for the BitLabs Offer Wall Iframe.
   * Dynamically injects the current user's ID to track completions.
   */
  public getIframeUrl(): string {
    const user = auth.getCurrentUser();
    const uid = user ? user.id : 'guest_preview_user';
    
    // Fallback if the key is still the placeholder
    if (this.config.apiKey === "YOUR_BITLABS_TOKEN") {
      return ""; 
    }
    
    const baseUrl = `https://web.bitlabs.ai/?token=${this.config.apiKey}&uid=${uid}`;
    const tagsParam = this.config.tags ? `&tags=${this.config.tags.join(',')}` : '';
    
    return `${baseUrl}${tagsParam}`;
  }

  public async fetchDirectSurveys(): Promise<Offer[]> {
    return [
      {
        id: 'bl-1',
        title: 'Quick Consumer Survey',
        description: 'Tell us about your shopping habits.',
        reward: 450,
        provider: 'BitLabs',
        category: 'Survey',
        difficulty: 'Easy',
        imageUrl: 'https://picsum.photos/seed/survey1/400/200'
      }
    ];
  }

  public async checkAvailability(): Promise<boolean> {
    return this.config.apiKey !== "YOUR_BITLABS_TOKEN";
  }
}

/**
 * GLOBAL INSTANCE
 * IMPORTANT: Replace "YOUR_BITLABS_TOKEN" with your real BitLabs token from their dashboard.
 * The Gemini key you provided is handled via process.env.API_KEY in geminiService.ts.
 */
export const bitLabs = new BitLabsService({
  apiKey: "YOUR_BITLABS_TOKEN", 
  uid: "dynamic",
});