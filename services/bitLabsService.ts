
import { BitLabsConfig, Offer } from "../types";

/**
 * SERVICE FRAMEWORK FOR BITLABS INTEGRATION
 * Documentation: https://developers.bitlabs.ai/
 */

export class BitLabsService {
  private config: BitLabsConfig;

  constructor(config: BitLabsConfig) {
    this.config = config;
  }

  /**
   * Generates the URL for the BitLabs Offer Wall Iframe.
   * This is the easiest way to integrate BitLabs.
   */
  public getIframeUrl(): string {
    const { apiKey, uid, tags } = this.config;
    const baseUrl = `https://web.bitlabs.ai/?token=${apiKey}&uid=${uid}`;
    const tagsParam = tags ? `&tags=${tags.join(',')}` : '';
    return `${baseUrl}${tagsParam}`;
  }

  /**
   * Framework for Direct API access to get specific surveys/offers.
   * Requires server-side proxy or specific CORS setup if using client-side.
   */
  public async fetchDirectSurveys(): Promise<Offer[]> {
    // This is a placeholder for the actual API call
    // GET https://api.bitlabs.ai/v1/surveys?token=YOUR_TOKEN&uid=USER_ID
    
    // Simulating API response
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
      },
      {
        id: 'bl-2',
        title: 'Product Feedback',
        description: 'Give feedback on a new tech product.',
        reward: 1200,
        provider: 'BitLabs',
        category: 'Survey',
        difficulty: 'Medium',
        imageUrl: 'https://picsum.photos/seed/survey2/200/200'
      }
    ];
  }

  /**
   * Checks if there are available surveys for the user.
   */
  public async checkAvailability(): Promise<boolean> {
    try {
      // Logic to hit BitLabs /check endpoint
      return true;
    } catch {
      return false;
    }
  }
}

// Global instance for convenience (In production, populate with actual keys)
export const bitLabs = new BitLabsService({
  apiKey: "YOUR_BITLABS_TOKEN_HERE", // Replace with your actual token
  uid: "test-user-001", // Replace with dynamic user ID
});
