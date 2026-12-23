export const WHATSAPP_NUMBERS = ['254708718595', '254797755987'] as const;
export const PRIMARY_WHATSAPP_NUMBER = WHATSAPP_NUMBERS[0];
export const DISPLAY_PHONE_NUMBERS = ['0708 718 595', '0797 755 987'] as const;
export const TIKTOK_URL = 'https://www.tiktok.com/@luku_safi_laundro?is_from_webapp=1&sender_device=pc';
export const INSTAGRAM_URL = 'https://www.instagram.com/luku_safi_laundromat?utm_source=ig_web_button_share_sheet&hvrq=ZDNlZDc0MzIxNw==';

export type BookingMessage =
  | { kind: 'general' }
  | { kind: 'service'; service: string }
  | { kind: 'plan'; plan: string; price: string };

export function whatsappUrl(message: BookingMessage, number = PRIMARY_WHATSAPP_NUMBER): string {
  let text = "Hi Luku Safi Laundromat! I'd like to book a pickup and delivery.";
  if (message.kind === 'service') {
    text = `Hi Luku Safi Laundromat! I'd like to book your ${message.service} service. When can you pick up?`;
  } else if (message.kind === 'plan') {
    text = `Hi Luku Safi Laundromat! I'd like to book the ${message.plan} membership (${message.price}). When can I sign up?`;
  }
  return `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
}
