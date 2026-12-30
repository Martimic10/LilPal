import { NextResponse } from "next/server";
import {
  getSiteUrl,
  LILPAL_CURRENCY,
  LILPAL_PRICE_CENTS,
  LILPAL_PRODUCT_DESCRIPTION,
  LILPAL_PRODUCT_NAME,
} from "@/lib/checkout";
import { getStripe, isStripeConfigured } from "@/lib/stripe";

export async function POST(request: Request) {
  if (!isStripeConfigured()) {
    return NextResponse.json(
      {
        error:
          "Stripe is not configured yet. Add STRIPE_SECRET_KEY to .env.local and restart the server.",
      },
      { status: 503 },
    );
  }

  try {
    const stripe = getStripe();
    const siteUrl = getSiteUrl(request);
    const priceId = process.env.STRIPE_PRICE_ID;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      submit_type: "pay",
      billing_address_collection: "auto",
      line_items: [
        priceId
          ? { price: priceId, quantity: 1 }
          : {
              quantity: 1,
              price_data: {
                currency: LILPAL_CURRENCY,
                unit_amount: LILPAL_PRICE_CENTS,
                product_data: {
                  name: LILPAL_PRODUCT_NAME,
                  description: LILPAL_PRODUCT_DESCRIPTION,
                },
              },
            },
      ],
      success_url: `${siteUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${siteUrl}/cancel`,
      metadata: {
        product: "lilpal",
      },
    });

    if (!session.url) {
      return NextResponse.json(
        { error: "Stripe did not return a checkout URL." },
        { status: 500 },
      );
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe Checkout session failed", error);
    return NextResponse.json(
      { error: "Could not start Stripe Checkout. Please try again." },
      { status: 500 },
    );
  }
}
