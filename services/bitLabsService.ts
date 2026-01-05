
import { BitLabsConfig, Offer } from "../types";
import { auth } from "./authService";

/**
 * SERVICE FRAMEWORK FOR BITLABS INTEGRATION
 * Documentation: https://developers.bitlabs.ai/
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
    // Use the logged-in user's ID, or a guest fallback for preview
    const uid = user ? user.id : 'guest_preview_user';
    
    const baseUrl = `https://web.bitlabs.ai/?token=${this.config.apiKey}&uid=${uid}`;
    const tagsParam = this.config.tags ? `&tags=${this.config.tags.join(',')}` : '';
    
    return `${baseUrl}${tagsParam}`;
  }

  /**
   * Framework for Direct API access to get specific surveys/offers.
   */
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
        imageUrl: 'https://picsum.photos/seed/survey1/200/200'
      }
    ];
  }

  public async checkAvailability(): Promise<boolean> {
    return true;
  }
}

/**
 * GLOBAL INSTANCE
 * Note: The Gemini API key is handled automatically by the platform via process.env.API_KEY.
 * For BitLabs, replace "YOUR_BITLABS_TOKEN" with your actual BitLabs API token below.
 */
export const bitLabs = new BitLabsService({
  apiKey: "YOUR_BITLABS_TOKEN", // <--- Put your BITLABS key here when ready
  uid: "dynamic",
});
