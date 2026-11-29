export interface Web3FormsPayload {
  name: string;
  email: string;
  inquiryNature: string;
  message: string;
  botcheck?: boolean;
}

const WEB3FORMS_ACCESS_KEY = 'dbafdb11-ae3d-4e50-a2df-9d82d64ab70f';

/**
 * Submits a portfolio contact inquiry to the Web3Forms API.
 * Throws an Error when the request fails or Web3Forms returns success: false.
 */
export async function submitWeb3FormsInquiry(payload: Web3FormsPayload): Promise<void> {
  if (payload.botcheck) {
    return;
  }

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: `Portfolio Inquiry: ${payload.inquiryNature || 'General'} — from ${payload.name}`,
      from_name: 'Khagesh Portfolio',
      name: payload.name,
      email: payload.email,
      inquiryNature: payload.inquiryNature,
      message: payload.message,
    }),
  });

  const result = await response.json();
  if (!response.ok || !result?.success) {
    throw new Error(result?.message || 'Transmission failed. Please try again.');
  }
}
