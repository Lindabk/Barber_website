// WhatsApp Cloud API Service
// This service handles sending WhatsApp notifications for bookings

interface WhatsAppMessage {
  to: string;
  templateName?: string;
  templateData?: Record<string, string>;
  text?: string;
}

interface WhatsAppConfig {
  phoneNumberId: string;
  accessToken: string;
  businessAccountId: string;
}

export class WhatsAppService {
  private config: WhatsAppConfig | null = null;

  constructor() {
    // Check if WhatsApp credentials are configured
    if (
      process.env.WHATSAPP_PHONE_NUMBER_ID &&
      process.env.WHATSAPP_ACCESS_TOKEN &&
      process.env.WHATSAPP_BUSINESS_ACCOUNT_ID
    ) {
      this.config = {
        phoneNumberId: process.env.WHATSAPP_PHONE_NUMBER_ID,
        accessToken: process.env.WHATSAPP_ACCESS_TOKEN,
        businessAccountId: process.env.WHATSAPP_BUSINESS_ACCOUNT_ID,
      };
    }
  }

  isConfigured(): boolean {
    return this.config !== null;
  }

  /**
   * Send a text message via WhatsApp Cloud API
   */
  async sendTextMessage(to: string, text: string): Promise<boolean> {
    if (!this.config) {
      console.warn('WhatsApp not configured. Skipping message send.');
      return false;
    }

    try {
      const response = await fetch(
        `https://graph.facebook.com/v18.0/${this.config.phoneNumberId}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.config.accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: to.replace(/\D/g, ''), // Remove non-numeric characters
            text: { body: text },
          }),
        }
      );

      const data = await response.json();

      if (data.error) {
        console.error('WhatsApp API error:', data.error);
        return false;
      }

      console.log('WhatsApp message sent successfully:', data);
      return true;
    } catch (error) {
      console.error('Error sending WhatsApp message:', error);
      return false;
    }
  }

  /**
   * Send a template message via WhatsApp Cloud API
   */
  async sendTemplateMessage(
    to: string,
    templateName: string,
    templateData: Record<string, string>
  ): Promise<boolean> {
    if (!this.config) {
      console.warn('WhatsApp not configured. Skipping template message send.');
      return false;
    }

    try {
      const response = await fetch(
        `https://graph.facebook.com/v18.0/${this.config.phoneNumberId}/messages`,
        {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.config.accessToken}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            messaging_product: 'whatsapp',
            to: to.replace(/\D/g, ''),
            type: 'template',
            template: {
              name: templateName,
              language: { code: 'fr' },
              components: [
                {
                  type: 'body',
                  parameters: Object.entries(templateData).map(([key, value]) => ({
                    type: 'text',
                    text: value,
                  })),
                },
              ],
            },
          }),
        }
      );

      const data = await response.json();

      if (data.error) {
        console.error('WhatsApp API error:', data.error);
        return false;
      }

      console.log('WhatsApp template message sent successfully:', data);
      return true;
    } catch (error) {
      console.error('Error sending WhatsApp template message:', error);
      return false;
    }
  }

  /**
   * Send new booking notification
   */
  async sendNewBookingNotification(
    phoneNumber: string,
    customerName: string,
    serviceName: string,
    date: string,
    time: string
  ): Promise<boolean> {
    const message = `🎉 Nouvelle réservation!\n\nClient: ${customerName}\nService: ${serviceName}\nDate: ${date}\nHeure: ${time}\n\nVIP Salon de Coiff`;
    return this.sendTextMessage(phoneNumber, message);
  }

  /**
   * Send cancellation notification
   */
  async sendCancellationNotification(
    phoneNumber: string,
    customerName: string,
    serviceName: string,
    date: string,
    reason?: string
  ): Promise<boolean> {
    const message = `❌ Annulation de réservation\n\nClient: ${customerName}\nService: ${serviceName}\nDate: ${date}${reason ? `\nRaison: ${reason}` : ''}\n\nVIP Salon de Coiff`;
    return this.sendTextMessage(phoneNumber, message);
  }

  /**
   * Send rescheduling notification
   */
  async sendReschedulingNotification(
    phoneNumber: string,
    customerName: string,
    serviceName: string,
    oldDate: string,
    newDate: string,
    oldTime: string,
    newTime: string
  ): Promise<boolean> {
    const message = `🔄 Demande de report\n\nClient: ${customerName}\nService: ${serviceName}\nAncien: ${oldDate} à ${oldTime}\nNouveau: ${newDate} à ${newTime}\n\nVIP Salon de Coiff`;
    return this.sendTextMessage(phoneNumber, message);
  }

  /**
   * Send reminder notification
   */
  async sendReminderNotification(
    phoneNumber: string,
    customerName: string,
    serviceName: string,
    date: string,
    time: string
  ): Promise<boolean> {
    const message = `⏰ Rappel de rendez-vous\n\nBonjour ${customerName}!\n\nRappel: ${serviceName}\nDate: ${date}\nHeure: ${time}\n\nVIP Salon de Coiff`;
    return this.sendTextMessage(phoneNumber, message);
  }

  /**
   * Test WhatsApp connection
   */
  async testConnection(): Promise<{ success: boolean; message: string }> {
    if (!this.config) {
      return {
        success: false,
        message: 'WhatsApp credentials not configured',
      };
    }

    try {
      const response = await fetch(
        `https://graph.facebook.com/v18.0/${this.config.phoneNumberId}`,
        {
          method: 'GET',
          headers: {
            'Authorization': `Bearer ${this.config.accessToken}`,
          },
        }
      );

      const data = await response.json();

      if (data.error) {
        return {
          success: false,
          message: `API Error: ${data.error.message}`,
        };
      }

      return {
        success: true,
        message: 'WhatsApp connection successful',
      };
    } catch (error) {
      return {
        success: false,
        message: `Connection failed: ${error instanceof Error ? error.message : 'Unknown error'}`,
      };
    }
  }
}

// Singleton instance
export const whatsappService = new WhatsAppService();
