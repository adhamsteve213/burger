# Stripe Payment Integration Setup Guide

This guide will walk you through setting up Stripe payment integration for the Burger E-commerce application.

## Prerequisites

-   A Stripe account (free to create at [stripe.com](https://stripe.com))
-   Access to your project's `.env` file
-   Basic understanding of payment processing

## Step 1: Create a Stripe Account

1. Go to [https://stripe.com](https://stripe.com)
2. Click "Sign up" to create a new account
3. Complete the registration process
4. You'll be automatically placed in **Test Mode** (this is what you want for development)

## Step 2: Get Your API Keys

### Backend (Laravel) Setup

1. Log in to your Stripe Dashboard at [https://dashboard.stripe.com](https://dashboard.stripe.com)
2. Make sure you're in **Test Mode** (toggle in the top right corner)
3. Click on **Developers** in the left sidebar
4. Click on **API keys**
5. You'll see two keys:

    - **Publishable key** (starts with `pk_test_`)
    - **Secret key** (starts with `sk_test_`) - Click "Reveal test key" to see it

6. Open your Laravel `.env` file located at `c:\Users\user\Desktop\burger\.env`
7. Find these lines:
    ```
    STRIPE_SECRET_KEY=your_stripe_secret_key_here
    STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key_here
    ```
8. Replace `your_stripe_secret_key_here` with your **Secret key** from Stripe
    ```
    STRIPE_SECRET_KEY=sk_test_51Abc...xyz
    ```
9. Replace `` with your **Publishable key** from Stripe
    ```
    STRIPE_PUBLISHABLE_KEY=pk_test_51Abc...xyz
    ```
10. Save the `.env` file

### Frontend (React) Setup

1. Navigate to `c:\Users\user\Desktop\burger\burger-frontend`
2. Create a new file named `.env` (if it doesn't exist)
3. Add the following line with your **Publishable key**:
    ```
    VITE_STRIPE_PUBLISHABLE_KEY=pk_test_51Abc...xyz
    ```
4. Save the file

**Important:** Only use the **Publishable key** in the frontend. Never expose your Secret key in frontend code.

## Step 3: Restart Your Servers

After updating the environment variables, you need to restart both servers:

### Laravel Backend:

```powershell
# Stop the server (Ctrl+C if running)
# Then start it again
php artisan serve
```

### React Frontend:

```powershell
# Stop the server (Ctrl+C if running)
# Then start it again
npm run dev
```

## Step 4: Test the Integration

### Test Card Numbers

Stripe provides test card numbers that you can use to simulate different scenarios:

| Card Number           | Description        |
| --------------------- | ------------------ |
| `4242 4242 4242 4242` | Successful payment |
| `4000 0000 0000 0002` | Card declined      |
| `4000 0000 0000 9995` | Insufficient funds |
| `4000 0000 0000 0069` | Expired card       |

**For all test cards:**

-   Use any **future expiration date** (e.g., 12/25)
-   Use any **3-digit CVC** (e.g., 123)
-   Use any **ZIP code** (e.g., 12345)

### Testing the Payment Flow

1. Log in to your application
2. Add products to your cart
3. Go to checkout
4. Fill in delivery information
5. Select **"Credit/Debit Card"** as payment method
6. Click **"Continue to Payment"**
7. Enter test card details:
    - Card Number: `4242 4242 4242 4242`
    - Expiry: Any future date (e.g., `12/25`)
    - CVC: Any 3 digits (e.g., `123`)
8. Click **"Pay $XX.XX"**
9. If successful, you'll be redirected to your orders page

### Verify Payment in Stripe Dashboard

1. Go to [https://dashboard.stripe.com/test/payments](https://dashboard.stripe.com/test/payments)
2. You should see your test payment listed
3. Click on it to view details

## Step 5: Production Setup (When Ready to Go Live)

⚠️ **Do NOT use test keys in production!**

When you're ready to accept real payments:

1. Complete your Stripe account activation in the Dashboard
2. Switch from **Test Mode** to **Live Mode** (toggle in top right)
3. Get your **Live** API keys (they start with `pk_live_` and `sk_live_`)
4. Update your **production** `.env` files with the live keys:
    ```
    STRIPE_SECRET_KEY=sk_live_your_live_secret_key
    STRIPE_PUBLISHABLE_KEY=pk_live_your_live_publishable_key
    ```
5. Test thoroughly with real cards (start with small amounts)
6. Set up webhooks for production to handle payment events
7. Ensure SSL/HTTPS is enabled on your production server

## Troubleshooting

### "Invalid API Key" Error

-   Double-check that you've copied the full key without extra spaces
-   Ensure you've restarted both servers after updating `.env`
-   Verify you're using the correct key for test/live mode

### Payment Not Processing

-   Check browser console for errors
-   Verify the Stripe publishable key is correctly set in frontend `.env`
-   Ensure you're in test mode and using test card numbers

### "Payment Intent Not Found" Error

-   This usually means the backend couldn't create a payment intent
-   Check that the secret key is set correctly in Laravel `.env`
-   Look at Laravel logs: `storage/logs/laravel.log`

### Card Declined in Test Mode

-   If using `4242 4242 4242 4242` and it's declining, check:
    -   Stripe account is in test mode
    -   You're using a future expiration date
    -   Backend secret key matches your test mode key

## Security Best Practices

1. **Never commit `.env` files** to version control
2. **Never expose secret keys** in frontend code or public repositories
3. **Use environment variables** for all sensitive data
4. **Enable HTTPS** in production
5. **Validate payment amounts** on the server-side
6. **Log payment attempts** for auditing
7. **Set up Stripe webhooks** to handle events reliably
8. **Implement proper error handling** for failed payments

## Additional Resources

-   [Stripe Documentation](https://stripe.com/docs)
-   [Stripe Test Cards](https://stripe.com/docs/testing)
-   [Stripe API Reference](https://stripe.com/docs/api)
-   [Laravel Stripe Integration](https://stripe.com/docs/stripe-apps/build-backend)
-   [React Stripe.js Documentation](https://stripe.com/docs/stripe-js/react)

## Support

If you encounter issues:

1. Check the [Stripe Documentation](https://stripe.com/docs)
2. Review error messages in browser console and Laravel logs
3. Verify all API keys are correct and servers are restarted
4. Contact Stripe Support through your dashboard

## Payment Flow Summary

1. **User adds items to cart** → Proceeds to checkout
2. **User enters delivery info** → Selects "Credit/Debit Card"
3. **Frontend creates payment intent** → Calls `/api/payment/create-intent`
4. **Backend generates Stripe PaymentIntent** → Returns client secret
5. **User enters card details** → Stripe validates in real-time
6. **Frontend confirms payment** → Uses Stripe.js to process
7. **Payment succeeds** → Order created with payment_intent_id
8. **Order confirmation** → User redirected to orders page

---

**Version:** 1.0  
**Last Updated:** December 2025  
**Stripe PHP SDK Version:** 19.0.0  
**Stripe.js Version:** Latest (loaded via CDN)
