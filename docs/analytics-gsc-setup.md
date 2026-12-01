# Search Console, Analytics & Webmaster Setup Guide

> **Note:** Live verification and tracking require a published domain (`https://...`). Keep `.env.local` blank or pointed at `http://localhost:3000` during local review.

---

## 1. Google Search Console (GSC)

1. After deploying your portfolio to a live domain, visit [Google Search Console](https://search.google.com/search-console).
2. Add your property (prefer **Domain property** via DNS TXT verification if you own a custom domain, or **URL prefix** with the HTML meta tag).
3. If using the HTML meta tag method, copy the `content="..."` value and add it to `.env.local`:
   ```env
   NEXT_PUBLIC_GSC_VERIFICATION=your_verification_token_here
   ```
4. Rebuild and redeploy so `<meta name="google-site-verification" ... />` renders in `<head>`.
5. Click **Verify** inside GSC.
6. Go to **Sitemaps** -> submit `sitemap.xml` (`https://yourdomain.com/sitemap.xml`).
7. Use **URL Inspection** on `/`, `/about`, `/services`, `/projects`, and `/blog` to confirm Googlebot renders HTML cleanly and check for coverage warnings.

---

## 2. Google Analytics 4 (GA4)

1. Create a GA4 property in [Google Analytics](https://analytics.google.com/) and create a **Web Data Stream** for your live URL.
2. Copy the Measurement ID (`G-XXXXXXXXXX`) into `.env.local`:
   ```env
   NEXT_PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
   ```
3. `src/components/AnalyticsScripts.tsx` automatically loads the GA4 script only when this ID is non-empty.
4. Configure key conversion events inside GA4 once live:
   - Contact inquiry submission (`form_submit` or thank-you confirmation)
   - Resume PDF click (`file_download`)
   - Direct email / WhatsApp link clicks

---

## 3. Bing Webmaster Tools (Supports Bing & Copilot Indexing)

1. Open [Bing Webmaster Tools](https://www.bing.com/webmasters) and sign in.
2. You can import directly from Google Search Console or verify using the HTML meta tag (`msvalidate.01`).
3. Set `NEXT_PUBLIC_BING_VERIFICATION=your_bing_token` in `.env.local`, rebuild, and verify.
4. Submit `https://yourdomain.com/sitemap.xml` inside Bing Webmaster Tools.

---

## 4. Optional: Google Tag Manager & Microsoft Clarity

- **Google Tag Manager (`NEXT_PUBLIC_GTM_ID`):** Add `GTM-XXXXXXX` when you want centralized tag management for GA4, Google Ads conversion tags, and custom CTA clicks (avoid duplicating GA4 in both direct script and GTM).
- **Microsoft Clarity (`NEXT_PUBLIC_CLARITY_ID`):** Add your Clarity project ID to inspect anonymous scroll depth, click maps, and mobile UX friction.
